
[![Contentstack](https://www.contentstack.com/docs/static/images/contentstack.png)](https://www.contentstack.com/)

Contentstack is a headless CMS with an API-first approach. It is a CMS that developers can use to build powerful cross-platform applications in their favorite languages. Build your application frontend, and Contentstack will take care of the rest. [Read More](https://www.contentstack.com/).

## Contentstack DataSync Content Store Filesystem

  Contentstack DataSync lets you sync your Contentstack data with your database, enabling you to save data locally and serve content directly from your database. It is a combination of four powerful modules that is [DataSync Webhook Listener](https://github.com/contentstack/webhook-listener), [DataSync Manager](https://github.com/contentstack/datasync-manager), [DataSync Asset Store Filesystem](https://github.com/contentstack/datasync-asset-store-filesystem), DataSync Content Store — [Filesystem](https://github.com/contentstack/datasync-content-store-filesystem) and [MongoDB](https://github.com/contentstack/datasync-content-store-mongodb).

This module is basically a Filesystem database where the DataSync Manager stores the most recent version of content. When the DataSync Manager syncs with the Contentstack server via a listener or any other device where the content is updated, it fetches that content and places it in the filesystem.

### Prerequisite
 - Node.js 20+  
 - Contentstack Data Sync Asset Store.

### Usage
This is how the datasync-content-store-filesystem is defined in the boilerplate:
```js
const assetStore = require('@contentstack/datasync-asset-store-filesystem')
const contentStore = require('@contentstack/datasync-content-store-filesystem')
const listener = require('@contentstack/webhook-listener')
const syncManager = require('@contentstack/datasync-manager')
const config = require('./config')

syncManager.setAssetStore(assetStore) 
syncManager.setContentStore(contentStore)// Sets required asset store to sync manager.
syncManager.setListener(listener)
syncManager.setConfig(config)

syncManager.start()
.then(() => {
	console.log('Contentstack sync started successfully!')
})
.catch(console.error)

```

### Configuration

Here is the config table for the module:
|Property | DataType|Default|Description|
|--|--|--|--|
| contentStore.baseDir|string|./_contents|**Optional**. The location of the file for storing the contents|

### Path safety

Every value that becomes a folder or file name in a content path (locale, content type, branch, and any other
key in a custom pattern) is checked before the path is built. A value with a path separator, `..`, a NUL
character, an empty value, or a value that is not a string is rejected.

### Limits

This store is meant for small stacks. It is not supported for large stacks.

- Entries are kept as one JSON array per content type and locale. Every publish reads, parses and rewrites the
  whole file, so the cost of one publish grows with the size of the file.
- A file close to 512 MB (the largest string Node can hold) cannot be read. A content type with millions of
  entries reaches this.
- There is no lock around the read, change and write steps. Two publishes at the same time can lose an update.
For a large stack use the MongoDB content store (`@contentstack/datasync-content-store-mongodb`).

### Further Reading

-  [Getting started with Contentstack DataSync](https://www.contentstack.com/docs/guide/synchronization/contentstack-datasync)

### Support and Feature requests

You can send us an e-mail at [support@contentstack.com](mailto:support@contentstack.com) if you have any support or feature requests. Our support team is available 24/7 on the intercom. You can always get in touch and give us an opportunity to serve you better!

### License

This repository is published under the [MIT license](./LICENSE).