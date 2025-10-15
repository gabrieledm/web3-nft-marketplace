# Import '.env' file
-include .env

# Install foundry modules
install:
	forge install foundry-rs/forge-std@v1.9.6 && \
	forge install OpenZeppelin/openzeppelin-contracts@v5.2.0
# Remove foundry modules
remove:
	rm -rf lib

format:
	forge fmt
build:
	forge fmt && forge build

test-unit:
	forge test

anvil:
	anvil --load-state marketplace-anvil.json
anvil-dump:
	anvil --dump-state marketplace-anvil.json
anvil-setup:
	forge script script/SetupAnvil.s.sol \
	--rpc-url http://127.0.0.1:8545 \
	--private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 \
	--broadcast -vvv

mint-usdc:
	forge script script/MintUSDC.s.sol \
	--rpc-url http://127.0.0.1:8545 \
	--private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 \
	--broadcast -vvv