# Start from Ubuntu LTS
FROM ubuntu:22.04

ARG USER=anvil

# --- Basic system setup ---
ENV DEBIAN_FRONTEND=noninteractive
SHELL ["/bin/bash", "-c"]
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    ca-certificates curl git gnupg libc-dev libssl-dev libstdc++6 lsof lsb-release sudo unzip && \
    rm -rf /var/lib/apt/lists/*

# --- Create a non-root user ---
RUN useradd -m -s /bin/bash ${USER} && \
    echo "${USER} ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers


# --- Switch to non-root user ---
USER ${USER}
WORKDIR /home/${USER}

# --- Install Foundry ---
RUN curl -L https://foundry.paradigm.xyz | bash && \
    /home/${USER}/.foundry/bin/foundryup --install v1.3.6 && \
    echo 'export PATH="$PATH:/home/${USER}/.foundry/bin"' >> /home/${USER}/.bashrc

# --- Aliases & environment ---
ENV PATH="$PATH:/home/${USER}/.foundry/bin"

CMD ["anvil", "--load-state", "/home/anvil/marketplace-anvil.json", "--block-time", "2", "--host", "0.0.0.0"]

