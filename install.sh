#!/bin/bash
set -eu
# A tracked, unpinned Git installation lets Hermes discover future updates.
exec hermes plugins install https://github.com/Maurilio-Saddoud/orbit-kanban.git --enable
