import { useEffect, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

interface NicknameGateProps {
  initialValue: string;
  onSave: (nickname: string) => void;
  onGenerate: () => void;
}

export function NicknameGate({
  initialValue,
  onSave,
  onGenerate,
}: NicknameGateProps) {
  const { t } = useTranslation();
  const [nickname, setNickname] = useState(initialValue);

  useEffect(() => {
    setNickname(initialValue);
  }, [initialValue]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedNickname = nickname.trim();
    if (!trimmedNickname) {
      return;
    }

    onSave(trimmedNickname);
  };

  return (
    <div className="nickname-gate">
      <div className="nickname-panel">
        <p className="brand-mark">{t('appTitle')}</p>
        <p className="eyebrow">{t('nicknameGateEyebrow')}</p>
        <h1>{t('nicknameGateTitle')}</h1>
        <p className="subtitle">{t('nicknameGateDescription')}</p>

        <form className="nickname-form" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="nickname">
            {t('nickname')}
          </label>
          <input
            id="nickname"
            maxLength={24}
            placeholder={t('nicknamePlaceholder')}
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
          />
          <div className="nickname-actions">
            <button className="secondary-button" type="button" onClick={onGenerate}>
              {t('generateRandom')}
            </button>
            <button className="primary-button" type="submit">
              {t('enterApp')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
