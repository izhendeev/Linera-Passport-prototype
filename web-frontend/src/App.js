import React, { useCallback, useEffect, useMemo, useState } from "react";
import { gql, useLazyQuery, useMutation, useSubscription } from "@apollo/client";

import "./App.css";
import MintDialog from "./components/MintDialog";
import PassportDetails from "./components/PassportDetails";
import PassportList from "./components/PassportList";

const GET_ALL_PASSPORTS = gql`
  query AllPassports {
    allPassports {
      tokenId {
        id
      }
      owner
      ownerChain
      metadataUri
      imageUri
      contentHash
      achievements
      score
      createdAt
    }
  }
`;

const MINT_PASSPORT = gql`
  mutation MintPassport(
    $tokenId: TokenIdInput!
    $metadataUri: String!
    $imageUri: String!
    $contentHash: String!
  ) {
    mint(
      tokenId: $tokenId
      metadataUri: $metadataUri
      imageUri: $imageUri
      contentHash: $contentHash
    )
  }
`;

const ADD_ACHIEVEMENT = gql`
  mutation AddAchievement($tokenId: TokenIdInput!, $achievement: String!) {
    addAchievement(tokenId: $tokenId, achievement: $achievement)
  }
`;

const INCREASE_SCORE = gql`
  mutation IncreaseScore($tokenId: TokenIdInput!, $amount: UnsignedLong!) {
    increaseScore(tokenId: $tokenId, amount: $amount)
  }
`;

const NOTIFICATION_SUBSCRIPTION = gql`
  subscription Notifications($chainId: ID!) {
    notifications(chainId: $chainId)
  }
`;

const AUTO_ACHIEVEMENTS = [
  (passport) =>
    passport?.createdAt
      ? `Registered on ${passport.createdAt}`
      : null,
  () => "NFT Passport User",
];

const extractErrorMessage = (error) => {
  if (!error) {
    return "Unknown error";
  }

  const graphqlMessage = error.graphQLErrors?.[0]?.message;
  if (graphqlMessage) {
    return graphqlMessage;
  }

  const networkError = error.networkError;
  const networkMessage =
    networkError?.result?.errors?.[0]?.message || networkError?.message;
  if (networkMessage) {
    return networkMessage;
  }

  return error.message || "Unknown error";
};

const formatTokenId = (id) => {
    if (!id) {
      return "";
    }
    if (Array.isArray(id)) {
      return id.map((byte) => byte.toString(16).padStart(2, "0")).join("");
    }
    return id;
};

const buildPassportRows = (passports) =>
  passports.map((passport) => {
    const tokenIdRaw = passport?.tokenId?.id;
    const tokenId = formatTokenId(tokenIdRaw);
    return {
      tokenId,
      tokenIdBytes: tokenIdRaw,
      owner: passport.owner,
      ownerChain: passport.ownerChain,
      metadataUri: passport.metadataUri,
      imageUri: passport.imageUri,
      contentHash: passport.contentHash,
      achievements: passport.achievements ?? [],
      score: passport.score ?? 0,
      createdAt: passport.createdAt,
    };
  });

function App({ chainId, owner }) {
  const [isMintOpen, setMintOpen] = useState(false);
  const [selectedTokenId, setSelectedTokenId] = useState(null);
  const [autoGranting, setAutoGranting] = useState(false);

  const [mintError, setMintError] = useState("");
  const [minting, setMinting] = useState(false);

  const [achievementInput, setAchievementInput] = useState("");
  const [achievementError, setAchievementError] = useState("");
  const [achievementLoading, setAchievementLoading] = useState(false);

  const [scoreInput, setScoreInput] = useState("");
  const [scoreError, setScoreError] = useState("");
  const [scoreLoading, setScoreLoading] = useState(false);

  const [fetchPassports, {
    data: passportsData,
    called,
    loading: passportsLoading,
  }] = useLazyQuery(GET_ALL_PASSPORTS, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (!called) {
      fetchPassports();
    }
  }, [called, fetchPassports]);

  useSubscription(NOTIFICATION_SUBSCRIPTION, {
    variables: { chainId },
    onData: () => fetchPassports(),
  });

  const passports = useMemo(
    () => buildPassportRows(passportsData?.allPassports ?? []),
    [passportsData]
  );

  const selectedPassport = useMemo(
    () => passports.find((passport) => passport.tokenId === selectedTokenId) ?? null,
    [passports, selectedTokenId]
  );

  const ownerPassport = useMemo(
    () => passports.find((passport) => passport.owner === owner) ?? null,
    [passports, owner]
  );

  const [mintPassport] = useMutation(MINT_PASSPORT, {
    onError: (error) => {
      console.error('Mint mutation failed', error);
      setMintError(extractErrorMessage(error));
      setMinting(false);
    },
    onCompleted: () => {
      setMinting(false);
      setMintOpen(false);
      fetchPassports();
    },
  });

  const [addAchievementMutation] = useMutation(ADD_ACHIEVEMENT, {
    onError: (error) => {
      console.error('Add achievement mutation failed', error);
      setAchievementError(extractErrorMessage(error));
      setAchievementLoading(false);
    },
    onCompleted: () => {
      setAchievementLoading(false);
      setAchievementError("");
      setAchievementInput("");
      fetchPassports();
    },
  });

  const [increaseScoreMutation] = useMutation(INCREASE_SCORE, {
    onError: (error) => {
      console.error('Increase score mutation failed', error);
      setScoreError(extractErrorMessage(error));
      setScoreLoading(false);
    },
    onCompleted: () => {
      setScoreLoading(false);
      setScoreError("");
      setScoreInput("");
      fetchPassports();
    },
  });

  const handleMintSubmit = ({ metadataUri, imageUri, contentHash }) => {
    setMintError("");
    setMinting(true);

    const tokenIdBytes = Array.from(
      window.crypto.getRandomValues(new Uint8Array(16))
    );

    mintPassport({
      variables: {
        tokenId: { id: tokenIdBytes },
        metadataUri,
        imageUri,
        contentHash,
      },
    }).catch(() => undefined);
  };

  const handleAddAchievement = () => {
    if (!selectedPassport) {
      return;
    }
    const content = achievementInput.trim();
    if (!content) {
      setAchievementError("Achievement must not be empty.");
      return;
    }
    if (content.length > 256) {
      setAchievementError("Achievement must be at most 256 characters.");
      return;
    }
    setAchievementLoading(true);
    setAchievementError("");
    addAchievementMutation({
      variables: {
        tokenId: { id: selectedPassport.tokenIdBytes },
        achievement: content,
      },
    }).catch(() => undefined);
  };

  const handleIncreaseScore = () => {
    if (!selectedPassport) {
      return;
    }
    const parsed = Number(scoreInput);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setScoreError("Amount must be a positive number.");
      return;
    }
    setScoreLoading(true);
    setScoreError("");
    increaseScoreMutation({
      variables: {
        tokenId: { id: selectedPassport.tokenIdBytes },
        amount: parsed,
      },
    }).catch(() => undefined);
  };

  const grantAutoAchievements = useCallback(() => {
    if (autoGranting || !ownerPassport) {
      return;
    }
    const missing = AUTO_ACHIEVEMENTS
      .map((factory) => factory(ownerPassport))
      .filter((achievement) =>
        achievement && !ownerPassport.achievements.includes(achievement)
      );
    if (missing.length === 0) {
      return;
    }
    setAutoGranting(true);
    Promise.all(
      missing.map((achievement) =>
        addAchievementMutation({
          variables: {
            tokenId: { id: ownerPassport.tokenIdBytes },
            achievement,
          },
        })
      )
    )
      .catch(() => undefined)
      .finally(() => {
        setAutoGranting(false);
        fetchPassports();
      });
  }, [
    autoGranting,
    ownerPassport,
    addAchievementMutation,
    fetchPassports,
  ]);

  useEffect(() => {
    grantAutoAchievements();
  }, [grantAutoAchievements]);

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__title">Linera Passport</div>
        <div className="app__info">
          <span>Owner: {owner}</span>
          <span>Chain: {chainId}</span>
        </div>
        <button type="button" className="primary" onClick={() => setMintOpen(true)}>
          Mint Passport
        </button>
      </header>

      <main className="app__main">
        <section className="app__list">
          <h2>Passports</h2>
          <PassportList
            passports={passports}
            loading={passportsLoading}
            onSelect={(passport) => setSelectedTokenId(passport.tokenId)}
            selectedTokenId={selectedTokenId}
          />
        </section>

        <PassportDetails
          passport={selectedPassport}
          owner={owner}
          achievementInput={achievementInput}
          onAchievementInput={setAchievementInput}
          onAddAchievement={handleAddAchievement}
          achievementLoading={achievementLoading}
          achievementError={achievementError}
          scoreInput={scoreInput}
          onScoreInput={setScoreInput}
          onIncreaseScore={handleIncreaseScore}
          scoreLoading={scoreLoading}
          scoreError={scoreError}
        />
      </main>

      <MintDialog
        open={isMintOpen}
        onClose={() => {
          if (!minting) {
            setMintError("");
            setMintOpen(false);
          }
        }}
        onSubmit={handleMintSubmit}
        loading={minting}
        error={mintError}
      />
    </div>
  );
}

export default App;
