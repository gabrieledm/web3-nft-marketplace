"use client";

import {useAccount} from "wagmi";
import RecentlyListedNFTs from "@/components/RecentlyListed";
import {useEffect, useState} from "react";

export default function Home() {
    const {address, isConnected} = useAccount();

    const [isCompliant, setIsCompliant] = useState(true);

    useEffect(() => {
        const checkAddressCompliance = async (address: `0x${string}`) => {
            if (!address) return;

            const response = await fetch("/api/compliance", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({address}),
            })
            const result = await response.json();
            setIsCompliant(result.success && result.isApproved);
        }

        if (address) checkAddressCompliance(address)

    }, [address]);

    const className = "flex items-center justify-center p-4 md:p-6 xl:p-8"
    let result;
    if (!isCompliant) {
        result = <div className={className}>You are denied !!!</div>
    } else {
        if (!isConnected) {
            result =
                <div className={className}>
                    Please connect a wallet
                </div>
        } else {
            result =
                <div className={className}>
                    <RecentlyListedNFTs/>
                </div>
        }
    }

    return (
        <main>
            {result}
        </main>
    );
}
