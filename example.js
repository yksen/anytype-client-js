import { AnytypeClient } from './index.js';

// Example usage of the Anytype API JavaScript client

async function main() {
  // Initialize the client
  const client = new AnytypeClient({
    BASE: 'https://api.anytype.io',
    HEADERS: {
      'Authorization': 'Bearer YOUR_API_KEY_HERE'
    }
  });

  try {
    // List all spaces
    console.log('Fetching spaces...');
    const spaces = await client.spaces.listSpaces();
    console.log('Spaces:', spaces);

    if (spaces.data && spaces.data.length > 0) {
      const spaceId = spaces.data[0].id;

      // List objects in the first space
      console.log('\nFetching objects from space:', spaceId);
      const objects = await client.objects.listObjects(spaceId);
      console.log('Objects:', objects);

      // Create a new object
      console.log('\nCreating new object...');
      const newObject = await client.objects.createObject(spaceId, {
        type_key: 'page',
        name: 'Test Page from JS Client',
        body: 'This page was created using the JavaScript API client'
      });
      console.log('Created object:', newObject);

      // Update the object
      console.log('\nUpdating object...');
      const updatedObject = await client.objects.updateObject(
        spaceId,
        newObject.object.id,
        {
          name: 'Updated Test Page',
          body: 'This content has been updated'
        }
      );
      console.log('Updated object:', updatedObject);

      // Search for objects
      console.log('\nSearching for objects...');
      const searchResults = await client.search.searchSpace(spaceId, {
        query: 'Test',
        limit: 10
      });
      console.log('Search results:', searchResults);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
main();
