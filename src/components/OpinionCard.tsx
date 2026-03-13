import type { Opinion, VoteValue } from '../types';
import { useTranslation } from 'react-i18next';
import { VoteButtons } from './VoteButtons';

interface OpinionCardProps {
  opinion: Opinion;
  currentVote: VoteValue;
  onVote: (opinionId: string, vote: Exclude<VoteValue, 0>) => void;
}

export function OpinionCard({ opinion, currentVote, onVote }: OpinionCardProps) {
  const { i18n } = useTranslation();
  const formattedDate = new Date(opinion.createdAt).toLocaleDateString(
    i18n.resolvedLanguage === 'pt-BR' ? 'pt-BR' : 'en',
  );

  return (
    <article className="opinion-card">
      <VoteButtons
        score={opinion.score}
        currentVote={currentVote}
        onVote={(vote) => onVote(opinion.id, vote)}
      />
      <div className="opinion-content">
        <p className="opinion-text">{opinion.text}</p>
        <div className="opinion-meta">
          <span>@{opinion.author}</span>
          <span className="meta-separator" aria-hidden="true">
            /
          </span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </article>
  );
}
