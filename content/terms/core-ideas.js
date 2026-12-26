// Core ideas
window.TERMS.push(
  {
    "group": "Core ideas",
    "terms": [
      [
        "Scalability",
        "performance-vs-scalability",
        "Scaling is the process of adjusting a system's capacity to handle changes in load — more users, more data, more requests — without the system breaking down or slowing to a crawl."
      ],
      [
        "Latency",
        "latency-vs-throughput",
        "Latency is the time to perform some action or to produce some result."
      ],
      [
        "Throughput",
        "latency-vs-throughput",
        "Throughput is the number of such actions or results per unit of time."
      ],
      [
        "CAP theorem",
        "cap-theorem",
        "Networks aren't reliable, so you'll need to support partition tolerance. You'll need to make a software tradeoff between consistency and availability."
      ],
      [
        "Consistency",
        "cap-theorem",
        "Every read receives the most recent write or an error"
      ],
      [
        "Availability",
        "cap-theorem",
        "Every request receives a response, without guarantee that it contains the most recent version of the information"
      ],
      [
        "Partition tolerance",
        "cap-theorem",
        "The system continues to operate despite arbitrary partitioning due to network failures"
      ],
      [
        "Weak consistency",
        "weak-consistency",
        "After a write, reads may or may not see it."
      ],
      [
        "Eventual consistency",
        "eventual-consistency",
        "After a write, reads will eventually see it (typically within milliseconds)."
      ],
      [
        "Strong consistency",
        "strong-consistency",
        "After a write, reads will see it. Data is replicated synchronously."
      ],
      [
        "Active-passive fail-over",
        "active-passive",
        "With active-passive fail-over, heartbeats are sent between the active and the passive server on standby. If the heartbeat is interrupted, the passive server takes over the active's IP address and resumes service."
      ],
      [
        "Active-active fail-over",
        "active-active",
        "In active-active, both servers are managing traffic, spreading the load between them."
      ],
      [
        "Number of nines",
        "availability-in-numbers",
        "Availability is generally measured in number of 9s--a service with 99.99% availability is described as having four 9s."
      ]
    ]
  }
);
