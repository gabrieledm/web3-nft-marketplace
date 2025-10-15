# Start from Ubuntu LTS
FROM ubuntu:22.04

# --- Basic system setup ---
ENV DEBIAN_FRONTEND=noninteractive
SHELL ["/bin/bash", "-c"]
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    ca-certificates curl git gnupg libc-dev libssl-dev libstdc++6 lsof lsb-release sudo unzip && \
    rm -rf /var/lib/apt/lists/*

# --- Create a non-root user (node) ---
RUN useradd -m -s /bin/bash node && \
    echo "node ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

# --- Copy entrypoint ---
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# --- Install Docker Engine (full daemon for DinD) ---
RUN curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg && \
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] \
      https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" \
      > /etc/apt/sources.list.d/docker.list && \
    apt-get update && \
    apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin && \
    apt-get clean && rm -rf /var/lib/apt/lists/*
# --- Give node user Docker access ---
RUN usermod -aG docker node

# --- Switch to non-root user ---
USER node
WORKDIR /home/node

# --- Install NVM + Node 22 + Corepack (pnpm) ---
ENV NVM_DIR=/home/node/.nvm
ENV NODE_VERSION=22
RUN curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash && \
    . "$NVM_DIR/nvm.sh" && \
    nvm install $NODE_VERSION && \
    nvm alias default $NODE_VERSION && \
    nvm use default && \
    npm install -g corepack@latest && \
    corepack enable && \
    npm install -g npm@latest
# Make Node/NVM available to all shells
ENV PATH="$NVM_DIR/versions/node/v$NODE_VERSION/bin:$PATH"

# --- Install Foundry ---
RUN curl -L https://foundry.paradigm.xyz | bash && \
    /home/node/.foundry/bin/foundryup && \
    echo 'export PATH="$PATH:/home/node/.foundry/bin"' >> /home/node/.bashrc

# --- Install Rindexer ---
RUN curl -L https://rindexer.xyz/install.sh | bash

# --- Aliases & environment ---
RUN echo 'alias ll="ls -al --color=auto"' >> /home/node/.bash_aliases
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
ENV COREPACK_ENABLE_AUTO_PIN=0
ENV PATH="$PATH:/home/node/.foundry/bin"

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["bash"]

