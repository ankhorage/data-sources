import type { DataContractValue } from '@ankhorage/contracts/data';

import { isDataContractList, isDataContractRecord } from '../../../flow/dataContractGuards.js';

/***
 * Reads one STAC item, or one page of items, restricted to the expected collection.
 *
 * Returns `undefined` when the response is neither. Items of other collections are counted as
 * rejected.
 */
export function readStacPage(
  response: DataContractValue | undefined,
  collectionId: string,
): StacPage | undefined {
  if (response === undefined || !isDataContractRecord(response)) return undefined;
  const { features, links, type } = response;
  if (type === 'Feature') return selectItems([response], collectionId);
  if (type !== 'FeatureCollection' || features === undefined || !isDataContractList(features)) {
    return undefined;
  }

  const nextCursor = readNextCursor(links);
  return {
    ...selectItems(features, collectionId),
    ...(nextCursor === undefined ? {} : { nextCursor }),
  };
}

/*** Keeps identified records of the expected collection. */
function selectItems(candidates: readonly DataContractValue[], collectionId: string): StacPage {
  const items = candidates.flatMap((item) =>
    isDataContractRecord(item) && item.collection === collectionId && typeof item.id === 'string'
      ? [{ id: item.id, item }]
      : [],
  );
  return { items, rejectedItemCount: candidates.length - items.length };
}

/*** Extracts the opaque cursor from the STAC `next` link. */
function readNextCursor(links: DataContractValue | undefined): string | undefined {
  if (links === undefined || !isDataContractList(links)) return undefined;
  for (const link of links) {
    if (!isDataContractRecord(link) || link.rel !== 'next' || typeof link.href !== 'string') {
      continue;
    }
    const cursor = /[?&]cursor=([^&]+)/.exec(link.href)?.[1];
    return cursor === undefined ? undefined : decodeURIComponent(cursor);
  }
  return undefined;
}

interface StacPage {
  readonly items: readonly {
    readonly id: string;
    readonly item: Readonly<Record<string, DataContractValue>>;
  }[];
  readonly rejectedItemCount: number;
  readonly nextCursor?: string;
}
