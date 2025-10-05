import React, { useMemo } from "react";

const formatList = (value) => {
  if (!value || value.length === 0) {
    return '—';
  }
  return value.join(', ');
};

function PassportDetails({
  passport,
  owner,
  achievementInput,
  onAchievementInput,
  onAddAchievement,
  achievementLoading,
  achievementError,
  scoreInput,
  onScoreInput,
  onIncreaseScore,
  scoreLoading,
  scoreError,
}) {
  const isOwner = useMemo(() => passport?.owner === owner, [passport, owner]);

  if (!passport) {
    return (
      <section className="details">
        <h2>Passport Details</h2>
        <p>Select a passport to manage.</p>
      </section>
    );
  }

  return (
    <section className="details">
      <h2>Passport Details</h2>
      <dl>
        <div>
          <dt>Token Id</dt>
          <dd>{passport.tokenId}</dd>
        </div>
        <div>
          <dt>Owner</dt>
          <dd>{passport.owner}</dd>
        </div>
        <div>
          <dt>Metadata URI</dt>
          <dd>
            {passport.metadataUri ? (
              <a href={passport.metadataUri} target="_blank" rel="noopener noreferrer">
                {passport.metadataUri}
              </a>
            ) : '—'}
          </dd>
        </div>
        <div>
          <dt>Image URI</dt>
          <dd>
            {passport.imageUri ? (
              <a href={passport.imageUri} target="_blank" rel="noopener noreferrer">
                {passport.imageUri}
              </a>
            ) : '—'}
          </dd>
        </div>
        <div>
          <dt>Content Hash</dt>
          <dd>{passport.contentHash ?? '—'}</dd>
        </div>
        <div>
          <dt>Score</dt>
          <dd>{passport.score}</dd>
        </div>
        <div>
          <dt>Achievements</dt>
          <dd>{formatList(passport.achievements)}</dd>
        </div>
      </dl>

      {!isOwner ? (
        <p className="hint">Only the owner can modify the passport.</p>
      ) : (
        <div className="forms">
          <div className="card">
            <h3>Add Achievement</h3>
            {achievementError ? <div className="error">{achievementError}</div> : null}
            <label>
              Achievement
              <input
                value={achievementInput}
                onChange={(event) => onAchievementInput(event.target.value)}
                maxLength={256}
                disabled={achievementLoading}
              />
            </label>
            <button type="button" onClick={onAddAchievement} disabled={achievementLoading || !achievementInput.trim()}>
              {achievementLoading ? 'Saving…' : 'Add Achievement'}
            </button>
          </div>

          <div className="card">
            <h3>Increase Score</h3>
            {scoreError ? <div className="error">{scoreError}</div> : null}
            <label>
              Amount
              <input
                type="number"
                min={1}
                value={scoreInput}
                onChange={(event) => onScoreInput(event.target.value)}
                disabled={scoreLoading}
              />
            </label>
            <button type="button" onClick={onIncreaseScore} disabled={scoreLoading || !scoreInput.trim()}>
              {scoreLoading ? 'Saving…' : 'Increase Score'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default PassportDetails;
