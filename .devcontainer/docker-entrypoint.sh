#!/bin/bash

# Exit immediately if any command returns a non-zero exit status
set -e

# Start the docker service
sudo service docker start

# exec:   replaces the current shell process with the command that follows.
# sudo:   runs the command with elevated privileges but in this case it’s being used to switch users
# -E:       preserves the current environment variables when switching users
# -u node:  tells sudo to run the command as the user node
# "$@":     expands to all the arguments passed to the script, preserving spaces and special characters
#           Example:
#             ./myscript.sh npm start
#               will effectively run
#             sudo -E -u node npm start
exec sudo -E -u node "$@"

