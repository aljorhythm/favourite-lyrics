echo "tools.sh"

function install {
    echo "Installing dependencies..."
    npm install
}

function new-entry {
    npx zx new-entry.mjs
}