#!/usr/bin/env bash
# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
# Kept for the runbooks: the Elysium deploy is scripts/deploy-private-chain.sh with the elysium profile.
exec "$(dirname "$0")/deploy-private-chain.sh" elysium "$@"
