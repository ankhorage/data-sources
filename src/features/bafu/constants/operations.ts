export const BAFU_STATIONS_DOCUMENT = `query BafuStations($where: Water_Observations_Stations_Filter) {
  water {
    observations {
      stations(where: $where) {
        no
        name
        siteName
        riverName
        catchmentName
        localX
        localY
        latitude
        longitude
        status
        elevation
        adminName
        adminLevel
        coverageFrom
        coverageTo
      }
    }
  }
}`;

/** The live rows carry no unit fields, so units are read from the 10-minute series. */
export const BAFU_LIVE_DOCUMENT = `query BafuLiveObservations(
  $station: String!
  $parameters: [String!]!
  $from: AWSDateTime!
  $to: AWSDateTime!
  $unitsFrom: AWSDateTime!
) {
  water {
    observations {
      data_live(
        where: {
          stationNo: { _eq: $station }
          parameterName: { _in: $parameters }
          timestamp: { _gte: $from, _lt: $to }
        }
      ) {
        stationNo
        parameterName
        timestamp
        value
        releaseStatus
      }
      units: data_10min_mean(
        where: {
          station: { no: { _eq: $station } }
          parameterName: { _in: $parameters }
          timestamp: { _gte: $unitsFrom, _lt: $to }
        }
      ) {
        parameterName
        unitName
        unitSymbol
      }
    }
  }
}`;
