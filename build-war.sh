#!/bin/bash

# Step 1: Run npm build
echo "Running npm build..."
npm run build

# Step 2: Check if build was successful
if [ $? -ne 0 ]; then
  echo "npm build failed. Exiting..."
  exit 1
fi

# Step 3: Define the destination directory
DEST_DIR="anidrarpmweb"

# Step 4: Copy files to the destination directory
echo "Copying files to $DEST_DIR..."
cp -R ./build/* ./$DEST_DIR/

# Step 5: Verify the copy was successful
if [ $? -ne 0 ]; then
  echo "File copy failed. Exiting..."
  exit 1
fi

# Step 6: Create a WAR file in the destination directory
echo "Creating WAR file in $DEST_DIR..."
cd $DEST_DIR
jar -cvf anidrarpmweb.war .

# Step 7: Check if WAR creation was successful
if [ $? -ne 0 ]; then
  echo "WAR file creation failed. Exiting..."
  exit 1
fi

echo "Build and packaging completed successfully!"