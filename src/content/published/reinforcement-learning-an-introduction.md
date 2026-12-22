---
slug: reinforcement-learning-an-introduction
title: 强化学习简介
volume: Ⅰ
issueNum: 2
readingMins: 10
tags: [强化学习, 学习笔记]
series: 强化学习
seriesPart: 1
cover: /images/cartpole.gif
excerpt: 价值函数、马尔可夫决策过程、贝尔曼方程
caption:
---

## 基本概念与符号表示

强化学习研究的是智能体和环境交互的过程中，智能体想方设法最大化期望累积回报的课题

以倒立摆实验为例

![cartpole](/images/cartpole.gif)

策略定义：$\pi(a|s) = p(A_t = a | S_t = s)$

​		t时刻状态为s时，选择各个动作的概率分布，叫策略

轨迹定义：$\tau = (S_0, A_0, R_0, S_1, A_1, R_1, S_2, A_2, R_2, \cdots)$

S:state	A:action	R:reward(即时奖励)

## 价值函数

$G_t = R_t + \gamma R_{t+1} + \gamma^2 R_{t+2} + \cdots$

$G_t$:从t时刻起，按折扣累加的奖励(return)，叫回报/收益

$\gamma$：折扣因子(discount rate)

不难观察得：$G_t = R_t + \gamma G_{t+1}$（回报递推式）

回顾期望定义：把所有可能的结果，按照它们发生的概率进行加权，算出来的“平均值”

状态价值函数定义：$$V_\pi(s) = \mathbb{E}_\pi [G_t | S_t = s] = \mathbb{E}_\pi \left[ \sum_{k=0}^{\infty} \gamma^k R_{t+k} \mid S_t = s \right], \text{对所有的 } s \in S$$

另一种表现形式：$V_\pi(s) = \mathbb{E}_\pi [R_t + \gamma V_\pi(S_{t+1}) | S_t = s]$（贝尔曼期望方程（带状态值））

​			     $V_\pi(S_t) = \mathbb{E}_{\pi} [R_t + \gamma V_\pi(S_{t+1}) | S_t]$（贝尔曼期望方程（简写））

直观理解：当前状态的价值 =
1. 当前这一步能拿到的即时奖励 $R_t$
2. 加上下一步状态的价值 $V_\pi(S_{t+1})$，但要打个折扣
3. 全部按策略 $\pi$ 求期望（因为动作和状态转移都可能是随机的）

## 以倒立摆为例的编程实践

```python
import gymnasium as gym
import imageio_ffmpeg
from pathlib import Path
import random
import matplotlib.pyplot as plt
import matplotlib.animation as animation
from matplotlib import rc

env = gym.make("CartPole-v1", max_episode_steps=200, render_mode="rgb_array")

state, info = env.reset() # S_0
done = False
# 将每一步的即时奖励R_t都保存在一个列表中
episode_rewards = []
# 回报（总的奖励）
# G_0 = R_0 + γG_1
G = 0.0
# 每一帧图片保存下来
frames = []

# 折扣因子gamma：γ
gamma = 0.9

# 前向过程：玩一局游戏，采样一条轨迹τ(trajectory)
while not done:
    frames.append(env.render()) # 渲染每一步的图像并保存到数组中
    # 随机选择一个动作
    action = random.choice([0, 1])
    # 执行动作
    _, reward, terminated, truncated, _ = env.step(action)
    done = terminated or truncated
    # 将即时奖励R_t保存在数组中，前向计算
    episode_rewards.append(reward)

# 反向过程：逆序计算回报
# G_t = R_t + γG_{t+1}
# 最终计算出来的是G_0
for r in episode_rewards[::-1]:
    G = r + gamma * G

print("回报：", G)
env.close()


def show_animation(imgs):
    rc("animation", html="jshtml")
    fig, ax = plt.subplots(1, 1, figsize=(5, 3))
    frames = []

    ax.text(10, 20, "", fontsize=12, color="black")

    for i, img in enumerate(imgs):
        frame = [ax.imshow(img, animated=True)]
        frame.append(ax.text(10, 20, f"Step: {i+1}", animated=True))  # Step数表示
        frames.append(frame)

    ax.axis("off")

    ani = animation.ArtistAnimation(fig, frames, interval=100, blit=True)

    # 保存动画
    output_dir = Path(__file__).resolve().parent
    rc("animation", ffmpeg_path=imageio_ffmpeg.get_ffmpeg_exe())
    ani.save(output_dir / "cartpole.mp4", writer="ffmpeg")
    ani.save(output_dir / "cartpole.gif", writer="pillow")

    plt.close(fig)
    print(f'已保存 cartpole.mp4 和 cartpole.gif 到 {output_dir}')
    return ani


show_animation(frames)
```

## 马尔可夫决策过程(MDP)

这里假设策略固定，当前决策只依赖当前状态，且每个动作都会带来后果

状态转移概率定义：$p(s' | s, a)$

​		       	处于状态 𝑠 并执行了行动 𝑎 ，那么转移到下一个状态 𝑠′ 的概率

马尔可夫性质：$p(s_t | s_{t-1}, a_{t-1}) = p(s_t | s_{t-1}, a_{t-1}, s_{t-2}, a_{t-2}, \cdots, s_0, a_0)$

当智能体处于状态 𝑠 ，执行行动 𝑎，下一个状态是 𝑠′ 时，得到的奖励由函数 𝑟(𝑠, 𝑎, 𝑠′) 定义

## 贝尔曼方程

回顾期望的定义：$\mathbb{E}[X] = \sum_x x p(x)$

​			     $\mathbb{E}[f(X)] = \sum_x f(x) p(x)$

​			     $\mathbb{E}[X] = \mathbb{E}[\mathbb{E}[X|Y]]$：先固定 $Y$ 求 $X$ 的条件期望(本身是 $Y$ 的函数)，再对 $Y$ 求期望，结果等于直接求 $X$ 的无条件总期望：总平均 = 条件平均的平均

​			     $\mathbb{E}[X|Y] = \mathbb{E}[\mathbb{E}[X|Y,Z]|Y]$：在给定 $Y$ 的条件下，如果中间多一个变量 $Z$，可以先求 $X$ 在给定 $Y,Z$ 下的条件期望，再在 $Y$ 条件下对 $Z$ 求期望，结果不变：条件平均 = 通过中间变量的条件平均

### 推导贝尔曼方程

$$V_\pi(s) = \mathbb{E}_\pi [G_t | S_t = s]$$

​	  $$= \mathbb{E}_\pi [R_t | S_t = s] + \gamma \mathbb{E}_\pi [G_{t+1} | S_t = s]$$（期望的线性性质）

​		        ①	   +$\gamma$       ·      ②

①：

回顾一下

- $\pi(a|s)$：策略概率。在状态 $s$ 下，智能体选择动作 $a$ 的概率。
- $p(s'|s,a)$：环境转移概率。在状态 $s$ 执行动作 $a$ 后，环境转移到下一状态 $s'$ 的概率。
- $r(s,a,s')$：奖励函数。经历“状态 $s$ → 动作 $a$ → 状态 $s'$”这个完整步骤后，环境给出的具体即时奖励。

要算总期望，就是遍历所有可能发生的情况：

1. 智能体选动作 $a$（概率 $\pi(a|s)$）
2. 环境响应并跳到 $s'$（概率 $p(s'|s,a)$）
3. 这个过程产生奖励 $r(s,a,s')$
4. 这种情况联合发生的概率是 $\pi(a|s) \times p(s'|s,a)$，其贡献的奖励期望就是三者相乘。
5. 把所有可能的 $a$ 和 $s'$ 都算一遍并求和，就得到了左侧的总期望。

①：$\mathbb{E}_\pi [R_t | S_t = s] = \sum_a \sum_{s'} \pi(a|s) p(s'|s, a) r(s, a, s')$

②：

$$\mathbb{E}_{\pi}[G_{t+1}\mid S_t=s] = \sum_{G_{t+1}} p(G_{t+1}\mid S_t=s)\cdot G_{t+1}$$（期望的定义）

​			      $$= \sum_{G_{t+1}} \left\{ \sum_{s'} p(G_{t+1}, S_{t+1}=s' \mid S_t=s) \right\} \cdot G_{t+1}$$（引入下一状态$s'$，边缘概率展开）

​			      $$= \sum_{G_{t+1}} \left\{ \sum_{s'} p(G_{t+1}\mid S_{t+1}=s', S_t=s) \cdot p(S_{t+1}=s'\mid S_t=s) \right\} \cdot G_{t+1}$$（条件概率公式：$p(A,B|C)=p(A|B,C)p(B|C)$）[^1]

[^1]: 由条件概率定义：$$p(X,Y|Z)=\frac{p(X,Y,Z)}{p(Z)}$$       $$p(X|Y,Z)=\frac{p(X,Y,Z)}{p(Y,Z)}$$    所以$$p(X|Y,Z)p(Y|Z)=\frac{p(X,Y,Z)}{p(Y,Z)}\cdot \frac{p(Y,Z)}{p(Z)}=\frac{p(X,Y,Z)}{p(Z)}=p(X,Y|Z)$$

​			       $$= \sum_{G_{t+1}} \left\{ \sum_{s'} p(G_{t+1}\mid S_{t+1}=s') \cdot p(S_{t+1}=s'\mid S_t=s) \right\} \cdot G_{t+1}$$（马尔可夫性质简化）

​			       $$= \sum_{s'} p(S_{t+1}=s'\mid S_t=s) \left\{ \sum_{G_{t+1}} p(G_{t+1}\mid S_{t+1}=s') \cdot G_{t+1} \right\}$$（交换求和顺序，先对$G_{t+1}$求和、再对$s'$求和，把$p(S_{t+1}=s'\mid S_t=s)$提到外层）

​		       	$$= \sum_{s'} p(S_{t+1}=s'\mid S_t=s) \cdot \mathbb{E}_\pi[G_{t+1}\mid S_{t+1}=s']$$（大括号里正好是「已知$S_{t+1}=s'$时，$G_{t+1}$的期望」）

​			       $$= \sum_{s'} p(S_{t+1}=s'\mid S_t=s) v_\pi(s')$$（也就是状态价值函数的定义$v_\pi(s')=\mathbb{E}_\pi[G_{t+1}\mid S_{t+1}=s']$）

​			       $$= \sum_{a,s'} \pi(a|s) p(s'|s,a) v_\pi(s')$$

①+$\gamma$·②

$$\begin{aligned} v_{\pi}(s) &= \mathbb{E}_{\pi}[R_t \mid S_t=s] + \gamma \mathbb{E}_{\pi}[G_{t+1} \mid S_t=s] \\ &= \sum_{a,s'}\pi(a\mid s)p(s'\mid s,a)r(s,a,s') + \gamma\sum_{a,s'}\pi(a\mid s)p(s'\mid s,a)v_{\pi}(s') \\ &= \sum_{a,s'}\pi(a\mid s)p(s'\mid s,a)\left\{r(s,a,s')+\gamma v_{\pi}(s')\right\} \end{aligned}$$

贝尔曼方程是表示状态s的价值函数和下一个可能的状态s′的价值函数之间关系的式子。贝尔曼方程对所有状态s和任意固定的平稳马尔可夫策略π都成立。

### 推导贝尔曼期望方程

$$V_\pi(S_t)=\mathbb{E}_{\pi}[G_t\mid S_t]$$

​	    $$=\mathbb{E}_{\pi}[R_t+\gamma G_{t+1}\mid S_t]$$

​	    $$=\mathbb{E}_{\pi}[R_t\mid S_t]+\gamma\mathbb{E}_{\pi}[G_{t+1}\mid S_t]$$(期望的线性性质)

​	    $$=\mathbb{E}_{\pi}[R_t\mid S_t]+\gamma\,\mathbb{E}_{\pi}\Big[\underbrace{\mathbb{E}_{\pi}[G_{t+1}\mid S_{t+1}]}_{\text{内层}}\;\Big|\;S_t\Big]$$（全期望公式）[^2]

[^2]: 直观：要知道从 $t$ 看 $G_{t+1}$ 的期望，可以先看“假如下一状态是 $S_{t+1}$ 时期望多少”，再对 $S_{t+1}$ 按转移概率平均

​	    $$=\mathbb{E}_{\pi}[R_t\mid S_t]+\gamma\,\mathbb{E}_{\pi}[V_\pi(S_{t+1})\mid S_t]$$（因为价值函数定义就是内层）

​	    $$=\mathbb{E}_{\pi}[R_t+\gamma V_\pi(S_{t+1})\mid S_t]$$（期望线性合并）

一个状态的价值 = 当前即时奖励期望 + 折扣后的下一状态价值的期望
