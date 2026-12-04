[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/penningtonfdangelog-design/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/penningtonfdangelog-design/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# Sum up 4 December's world news in one image

One newspaper front page summing up Friday 4 December 2026 in six stories,
built for [make.fun's "Sum up 4 December's world news in one image" bounty](https://make.fun/bounty/news-image-20261204)
($100 total prize, $20 for 1st place).

## The six stories

| Story | What happened |
| --- | --- |
| Iran vows to break blockade | Tehran vowed to break the U.S. naval blockade in the Strait of Hormuz as the government braces for protests |
| Kyiv mall hit | Russian strikes hit a shopping mall in Kyiv, killing four; Estonia closed its border with Russia |
| Kim ends China visit | Kim Jong Un concluded his state visit to China after meeting Xi Jinping; Trump and Xi are set to meet at the G20 |
| Nvidia chief grilled | Nvidia CEO Jensen Huang testified before the U.S. Senate over chips reaching China |
| Bolton faces sentencing | Former national security adviser John Bolton is sentenced in Maryland after pleading guilty to retaining classified information |
| Trump signs 63 pardons | The president signed 63 pardons and commutations, the largest batch of his second term |

Sources checked on the morning of 4 December 2026 (CST): AP, The Guardian,
USA Today, New York Post, NBC News, and daily news briefings for 4 December 2026.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) copies `news.jpg`
(1024×1024 JPEG, about 289 KB) to `/output/entry.png`. Set
`MAKEFUN_OUTPUT_DIR` to write elsewhere for a local test:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice produces byte-identical output.
