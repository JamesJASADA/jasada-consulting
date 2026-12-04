"use client";

import {
  ExpandableTile,
  TileAboveTheFoldContent,
  TileBelowTheFoldContent,
} from "@carbon/react";

type Props = {
  /** Always-visible introduction. Not repeated in the expanded content. */
  intro: string;
  /** Additional paragraphs revealed on expand; they continue from the intro. */
  moreParagraphs: readonly string[];
};

export function HistoryExpandable({ intro, moreParagraphs }: Props) {
  return (
    <ExpandableTile
      tileCollapsedLabel="Show more"
      tileExpandedLabel="Show less"
      tileCollapsedIconText="Expand history"
      tileExpandedIconText="Collapse history"
    >
      <TileAboveTheFoldContent>
        <p className="cds--type-body-01">{intro}</p>
      </TileAboveTheFoldContent>
      <TileBelowTheFoldContent>
        {moreParagraphs.map((text, index) => (
          <p
            key={index}
            className="cds--type-body-01 history-more"
          >
            {text}
          </p>
        ))}
      </TileBelowTheFoldContent>
    </ExpandableTile>
  );
}
