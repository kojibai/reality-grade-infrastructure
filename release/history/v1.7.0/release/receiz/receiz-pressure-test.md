# Receiz v131.0.0 pressure measurements

This public summary accompanies the [tagged release](v131.0.0/v131.0.0.md). The four processes shared one Mac. A separate generator sent synthetic requests to two application workers and an HTTP Crystal. The workload used one hot profile.

At 800 scheduled operations per second over 3,750 seconds, all 2,999,671 admitted requests completed correctly. The generator found its 32 slots occupied at 329 scheduled arrivals across 16 reporting windows.

| Operation | Completed | p50 ms | p95 ms | p99 ms | Max ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Idle poll | 2,099,767 | 1.04 | 2.30 | 4.13 | 129.88 |
| Profile read | 599,934 | 1.42 | 2.84 | 5.32 | 141.78 |
| Repeated follow | 299,970 | 1.44 | 2.93 | 5.30 | 136.23 |

Of the missed starts, 277 overlapped samples with at most 1% idle CPU, 39 occurred above that threshold and 13 preceded observation. These observations show contention. They leave the cause of individual stalls open. The zero-miss target and multi-host capacity still require separate tests.

In a separate browser experiment with one million synthetic receipts and one million history entries, the exact lookup took 0.2 ms before discovery and 4.4 ms at p95 during discovery. Background discovery took 29.15 seconds. With 11,000 sealed children an exact cold retry took 3.53 ms and read zero children. First transfer still requires the underlying work.
