# RoboProbe project page with interactive case studies

- Page: https://wilsonnijc-bot.github.io/roboprobe-page/
- Paper: [RoboProbe: Benchmarking Physical Plausibility of Robot World Models](https://arxiv.org/abs/2611.32152)
- Official project page: [harvard-ai-and-robotics-lab.github.io/roboprobe](https://harvard-ai-and-robotics-lab.github.io/roboprobe/)
- Dataset: [RoboProbe/RPBench](https://huggingface.co/datasets/RoboProbe/RPBench)

Plain static files, no build step. `demo/` is the interactive viewer (three.js); `demo/index.html` also runs on its own.

```bash
python3 -m http.server 8000
```
