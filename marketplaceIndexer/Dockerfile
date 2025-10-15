# Start from Ubuntu LTS
FROM ubuntu:22.04

ARG USER=rindexer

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

# --- Install Rindexer ---
#RUN curl -L https://rindexer.xyz/install.sh | bash && \
#    echo 'export PATH="$PATH:/home/${USER}/.rindexer/bin/rindexer"' >> /home/${USER}/.bashrc
RUN curl -L https://rindexer.xyz/install.sh | bash

# --- Aliases & environment ---
ENV PATH="$PATH:/home/${USER}/.rindexer/bin"

#CMD ["rindexer", "start", "all"]

