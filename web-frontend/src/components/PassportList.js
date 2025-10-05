import React from "react";

function PassportList({ passports, loading, onSelect, selectedTokenId }) {
  if (loading) {
    return <div>Loading passports...</div>;
  }

  if (!passports || passports.length === 0) {
    return <div>No passports found.</div>;
  }

  return (
    <ul className="passport-list">
      {passports.map((passport) => {
        const tokenId = passport.tokenId;
        const isSelected = selectedTokenId === tokenId;
        return (
          <li key={tokenId}>
            <button
              type="button"
              className={isSelected ? 'selected' : ''}
              onClick={() => onSelect(passport)}
            >
              <span className="token">{tokenId}</span>
              <span className="owner">{passport.owner}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default PassportList;
