// Network and traffic
window.TERMS.push(
  {
    "group": "Network and traffic",
    "terms": [
      [
        "DNS",
        "domain-name-system",
        "A Domain Name System (DNS) translates a domain name such as www.example.com to an IP address."
      ],
      [
        "NS record",
        "domain-name-system",
        "Specifies the DNS servers for your domain/subdomain."
      ],
      [
        "MX record",
        "domain-name-system",
        "Specifies the mail servers for accepting messages."
      ],
      [
        "A record",
        "domain-name-system",
        "Points a name to an IP address."
      ],
      [
        "CDN",
        "content-delivery-network",
        "A content delivery network (CDN) is a globally distributed network of proxy servers, serving content from locations closer to the user."
      ],
      [
        "Push CDN",
        "push-cdns",
        "Push CDNs receive new content whenever changes occur on your server."
      ],
      [
        "Pull CDN",
        "pull-cdns",
        "Pull CDNs grab new content from your server when the first user requests the content."
      ],
      [
        "Time to live (TTL)",
        "pull-cdns",
        "A time-to-live (TTL) determines how long content is cached."
      ],
      [
        "Load balancer",
        "load-balancer",
        "Load balancers distribute incoming client requests to computing resources such as application servers and databases."
      ],
      [
        "Layer 4 load balancing",
        "layer-4-load-balancing",
        "Layer 4 load balancers look at info at the transport layer to decide how to distribute requests. Generally, this involves the source, destination IP addresses, and ports in the header, but not the contents of the packet."
      ],
      [
        "Layer 7 load balancing",
        "layer-7-load-balancing",
        "Layer 7 load balancers look at the application layer to decide how to distribute requests. This can involve contents of the header, message, and cookies."
      ],
      [
        "Session persistence",
        "load-balancer",
        "Issue cookies and route a specific client's requests to same instance if the web apps do not keep track of sessions"
      ],
      [
        "SSL termination",
        "load-balancer",
        "Decrypt incoming requests and encrypt server responses so backend servers do not have to perform these potentially expensive operations"
      ],
      [
        "Horizontal scaling",
        "horizontal-scaling",
        "Scaling out using commodity machines is more cost efficient and results in higher availability than scaling up a single server on more expensive hardware, called Vertical Scaling."
      ],
      [
        "Reverse proxy",
        "reverse-proxy-web-server",
        "A reverse proxy is a web server that centralizes internal services and provides unified interfaces to the public."
      ]
    ]
  }
);
