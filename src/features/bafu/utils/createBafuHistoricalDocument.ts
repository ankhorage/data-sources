import type { BafuAggregation } from '../../../types/bafu.js';

/*** Builds the fixed-shape query document for one published aggregation table. */
export function createBafuHistoricalDocument(aggregation: BafuAggregation): string {
  return `query BafuHistoricalObservations(
  $station: String!
  $parameters: [String!]!
  $from: AWSDateTime!
  $to: AWSDateTime!
) {
  water {
    observations {
      ${aggregation}(
        where: {
          station: { no: { _eq: $station } }
          parameterName: { _in: $parameters }
          timestamp: { _gte: $from, _lt: $to }
        }
      ) {
        parameterName
        unitName
        unitSymbol
        timestamp
        value
        releaseState
        station {
          no
        }
      }
    }
  }
}`;
}
