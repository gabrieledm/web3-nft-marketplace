import { fetchListedNFTs, ListedNFT, NFTQueryResponseData } from "@/utils/api";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

export type UseGetListedNFTsResponse = {
  nftDataList: RecentNFT[];
  isLoading: false | true | boolean;
  error: Error | null;
};

export type RecentNFT = {
  tokenId: string;
  contractAddress: string;
  price: string;
};

export const useGetListedNFTs = (): UseGetListedNFTsResponse => {
  const { data, isLoading, error } = useQuery<NFTQueryResponseData>({
    queryFn: fetchListedNFTs,
    queryKey: ["listedNFTs"],
  });

  const nftDataList = useMemo(() => {
    if (!data) return [];

    const boughtNFTs = new Set<string>();
    const canceledNFTs = new Set<string>();

    data.allItemBoughts.nodes.forEach((item) => {
      boughtNFTs.add(`${item.nftAddress}-${item.tokenId}`);
    });
    data.allItemCanceleds.nodes.forEach((item) => {
      canceledNFTs.add(`${item.nftAddress}-${item.tokenId}`);
    });

    const availableNFTs = data.allItemListeds.nodes.filter((item) => {
      if (!item.tokenId || !item.nftAddress) return false;

      const key = `${item.nftAddress}-${item.tokenId}`;
      return !boughtNFTs.has(key) && !canceledNFTs.has(key);
    });

    const recentNFTs = availableNFTs.slice(0, 100);
    return recentNFTs.map(
      (nft: ListedNFT): RecentNFT => ({
        tokenId: nft.tokenId,
        contractAddress: nft.nftAddress,
        price: nft.price,
      }),
    );
  }, [data]);

  return {
    isLoading,
    error,
    nftDataList,
  };
};
