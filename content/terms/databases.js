// Databases
window.TERMS.push(
  {
    "group": "Databases",
    "terms": [
      [
        "RDBMS",
        "relational-database-management-system-rdbms",
        "A relational database like SQL is a collection of data items organized in tables."
      ],
      [
        "ACID",
        "relational-database-management-system-rdbms",
        "ACID is a set of properties of relational database transactions."
      ],
      [
        "Atomicity",
        "relational-database-management-system-rdbms",
        "Each transaction is all or nothing"
      ],
      [
        "Isolation",
        "relational-database-management-system-rdbms",
        "Executing transactions concurrently has the same results as if the transactions were executed serially"
      ],
      [
        "Durability",
        "relational-database-management-system-rdbms",
        "Once a transaction has been committed, it will remain so"
      ],
      [
        "Master-slave replication",
        "master-slave-replication",
        "The master serves reads and writes, replicating writes to one or more slaves, which serve only reads."
      ],
      [
        "Master-master replication",
        "master-master-replication",
        "Both masters serve reads and writes and coordinate with each other on writes."
      ],
      [
        "Federation",
        "federation",
        "Federation (or functional partitioning) splits up databases by function."
      ],
      [
        "Sharding",
        "sharding",
        "Sharding distributes data across different databases such that each database can only manage a subset of the data."
      ],
      [
        "Denormalization",
        "denormalization",
        "Denormalization attempts to improve read performance at the expense of some write performance."
      ],
      [
        "NoSQL",
        "nosql",
        "NoSQL is a collection of data items represented in a key-value store, document store, wide column store, or a graph database."
      ],
      [
        "BASE",
        "nosql",
        "BASE is often used to describe the properties of NoSQL databases. In comparison with the CAP Theorem, BASE chooses availability over consistency."
      ],
      [
        "Key-value store",
        "key-value-store",
        "A key-value store generally allows for O(1) reads and writes and is often backed by memory or SSD."
      ],
      [
        "Document store",
        "document-store",
        "A document store is centered around documents (XML, JSON, binary, etc), where a document stores all information for a given object."
      ],
      [
        "Wide column store",
        "wide-column-store",
        "A wide column store's basic unit of data is a column (name/value pair)."
      ],
      [
        "Graph database",
        "graph-database",
        "In a graph database, each node is a record and each arc is a relationship between two nodes."
      ]
    ]
  }
);
