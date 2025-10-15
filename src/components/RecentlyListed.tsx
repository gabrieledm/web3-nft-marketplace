import NFTBox from "./NFTBox";
import Link from "next/link";
import {useGetListedNFTs} from "@/hooks/useGetNFTs";

// Main component that uses the custom hook
export default function RecentlyListedNFTs() {
    const {nftDataList, isLoading, error} = useGetListedNFTs()

    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <p className="text-lg text-gray-600">Loading recently listed NFTs...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <p className="text-red-500 font-semibold">Error fetching NFTs.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Button to list NFT */}
            <div className="mt-8 text-center">
                <Link
                    href="/list-nft"
                    className="inline-block py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    List Your NFT
                </Link>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold mb-6">Recently Listed NFTs</h2>

            {/* NFT Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {nftDataList.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500">
                        No NFTs listed yet.
                    </p>
                ) : (
                    nftDataList.map((nft) => (
                        <Link
                            key={`${nft.contractAddress}-${nft.tokenId}`}
                            href={`/buy-nft/${nft.contractAddress}/${nft.tokenId}`}
                            className="block transform transition hover:scale-105"
                        >
                            <NFTBox
                                tokenId={nft.tokenId}
                                contractAddress={nft.contractAddress}
                                price={nft.price}
                            />
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
