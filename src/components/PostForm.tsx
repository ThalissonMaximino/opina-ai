import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

interface PostFormProps {
  nickname: string;
  onClose: () => void;
  onPost: (text: string) => void;
}

export function PostForm({ nickname, onClose, onPost }: PostFormProps) {
  const { t } = useTranslation();
  const [text, setText] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }

    onPost(trimmedText);
    setText('');
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="panel composer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-opinion-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="composer-header">
          <div>
            <p className="eyebrow">{t('shareATake')}</p>
            <h2 id="post-opinion-title">{t('postOpinion')}</h2>
          </div>
          <button className="modal-close-button" type="button" onClick={onClose}>
            {t('modalClose')}
          </button>
        </div>

        <form className="post-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="opinion-text">
            {t('opinionLabel')}
          </label>
          <textarea
            id="opinion-text"
            maxLength={180}
            placeholder={t('whatDoYouThink')}
            rows={5}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="post-form-footer">
            <span className="nickname-chip">@{nickname}</span>
            <span className="char-counter">{text.trim().length}/180</span>
          </div>
          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose}>
              {t('cancel')}
            </button>
            <button className="primary-button" type="submit" disabled={!text.trim()}>
              {t('submit')}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
