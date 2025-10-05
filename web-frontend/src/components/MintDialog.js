import React, { useEffect, useState } from "react";

function MintDialog({
  open,
  onClose,
  onSubmit,
  loading,
  error,
}) {
  const [metadataUri, setMetadataUri] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [contentHash, setContentHash] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (!open) {
      setMetadataUri('');
      setImageUri('');
      setContentHash('');
      setLocalError('');
    }
  }, [open]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedMetadata = metadataUri.trim();
    const trimmedImage = imageUri.trim();
    const trimmedHash = contentHash.trim();

    if (!trimmedMetadata || !trimmedImage || !trimmedHash) {
      setLocalError('Please fill in all fields.');
      return;
    }
    if (
      trimmedMetadata.length > 256 ||
      trimmedImage.length > 256 ||
      trimmedHash.length > 256
    ) {
      setLocalError('Each field must be at most 256 characters long.');
      return;
    }

    setLocalError('');
    onSubmit({
      metadataUri: trimmedMetadata,
      imageUri: trimmedImage,
      contentHash: trimmedHash,
    });
  };

  if (!open) {
    return null;
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header>
          <h2>Mint Passport</h2>
        </header>
        <form onSubmit={handleSubmit}>
          {error ? (
            <div className="error">{error}</div>
          ) : null}
          {localError ? (
            <div className="error">{localError}</div>
          ) : null}
          <label>
            Metadata URI
            <input
              value={metadataUri}
              onChange={(event) => setMetadataUri(event.target.value)}
              disabled={loading}
              maxLength={256}
              required
            />
          </label>
          <label>
            Image URI
            <input
              value={imageUri}
              onChange={(event) => setImageUri(event.target.value)}
              disabled={loading}
              maxLength={256}
              required
            />
          </label>
          <label>
            Content Hash
            <input
              value={contentHash}
              onChange={(event) => setContentHash(event.target.value)}
              disabled={loading}
              maxLength={256}
              required
            />
          </label>
          <footer>
            <button type="submit" disabled={loading}>
              {loading ? 'Minting…' : 'Mint'}
            </button>
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default MintDialog;
