export type ListedNFT = {
  rindexerId: number;
  contractAddress: string;
  seller: string;
  nftAddress: string;
  tokenId: string;
  price: string;
  txHash: string;
  blockTimestamp: string;
  network: string;
};

export type BoughtNFT = {
  nftAddress: string;
  tokenId: string;
};

export type CanceledNFT = {
  nftAddress: string;
  tokenId: string;
};

export type NFTQueryResponse = {
  data: {
    allItemListeds: {
      nodes: ListedNFT[];
    };
    allItemBoughts: {
      nodes: BoughtNFT[];
    };
    allItemCanceleds: {
      nodes: CanceledNFT[];
    };
  };
};

export type NFTQueryResponseData = {
  allItemListeds: {
    nodes: ListedNFT[];
  };
  allItemBoughts: {
    nodes: BoughtNFT[];
  };
  allItemCanceleds: {
    nodes: CanceledNFT[];
  };
};

// GraphQL query to get listed NFTs
const GET_LISTED_NFTS = `
  query GetNFTs(
      $first: Int
      $orderBy: [ItemListedsOrderBy!]
      $boughtOrderBy: [ItemBoughtsOrderBy!]
      $canceledOrderBy: [ItemCanceledsOrderBy!]
  ) {
      allItemListeds(first: $first, orderBy: $orderBy) {
        nodes {
          rindexerId
          contractAddress
          seller
          nftAddress
          tokenId
          price
          txHash
          blockTimestamp
          network
        }
      }
    
      allItemBoughts(first: $first, orderBy: $boughtOrderBy) {
        nodes {
          nftAddress
          tokenId
        }
      }
    
      allItemCanceleds(first: $first, orderBy: $canceledOrderBy) {
        nodes {
          nftAddress
          tokenId
        }
      }
    }
`;

// Fetcher function
export async function fetchListedNFTs(): Promise<NFTQueryResponseData> {
  const res = await fetch("/api/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: GET_LISTED_NFTS,
      variables: {
        first: 30, // number of NFTs to fetch
        orderBy: ["BLOCK_NUMBER_DESC", "TX_INDEX_DESC"], // most recent first
        boughtOrderBy: ["BLOCK_NUMBER_DESC", "TX_INDEX_DESC"],
        canceledOrderBy: ["BLOCK_NUMBER_DESC", "TX_INDEX_DESC"],
      },
    }),
  });

  const json = await res.json();
  if (json.errors) {
    console.error(json.errors);
    throw new Error("Failed to fetch NFTs");
  }
  return json.data;
}
