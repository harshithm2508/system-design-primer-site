// Caching
window.TERMS.push(
  {
    "group": "Caching",
    "terms": [
      [
        "Caching",
        "cache",
        "Caching improves page load times and can reduce the load on your servers and databases."
      ],
      [
        "Cache-aside",
        "cache-aside",
        "The application is responsible for reading and writing from storage. The cache does not interact with storage directly."
      ],
      [
        "Write-through",
        "write-through",
        "The application uses the cache as the main data store, reading and writing data to it, while the cache is responsible for reading and writing to the database"
      ],
      [
        "Write-behind",
        "write-behind-write-back",
        "Asynchronously write entry to the data store, improving write performance"
      ],
      [
        "Refresh-ahead",
        "refresh-ahead",
        "You can configure the cache to automatically refresh any recently accessed cache entry prior to its expiration."
      ]
    ]
  }
);
