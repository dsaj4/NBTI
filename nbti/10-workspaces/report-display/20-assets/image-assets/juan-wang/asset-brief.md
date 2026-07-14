# 卷王 Asset Brief

更新日期：2026-06-16  
状态：DRAFT FOR REVIEW  
Case ID：`juan-wang`  
依据：`report-page-asset-spec@2026-06-16`、`30-copy/juan-wang/copy-brief.md`、`30-copy/juan-wang/copy-draft.md`  
参考结构：`00-current-case/dlah-cyber-judge/` 赛博判官展示页

## 1. Fixed Image Set

本 case 固定规划三张主图，参考赛博判官展示页：

```text
1. 单角色肖像
2. 张雪峰和卷王角色的舞台场景
3. 科比和卷王角色的舞台场景
```

不单独规划 OG 图、反内耗图、图标、纹理或装饰图。反内耗、停手线、自动加码等含义进入这三张图的构图元素，而不是新增资产类型。

## 2. Visual Direction

“卷王”的视觉不做王冠、奖杯、成功学海报，也不做疲惫崇拜。核心画面是高强度行动现场：伏案写字、运动跑步、凌晨球场、汗水、补给、互相鼓励的眼神。画面应让用户感到“被戳中”，而不是被表彰或被训话。

主视觉关键词：

- 红色头带
- 伏案提笔
- 并排跑步
- 白底球场
- 训练补给
- 补给与停顿

避免关键词：

- 王冠
- 奖杯
- 榜单第一
- 成功学握拳
- 过劳美化
- 品牌广告

## 3. Style Profile

建议风格：

- 参考赛博判官展示页：单角色肖像 + 名人舞台场景的切换机制。
- 非写实、可读性强的半插画或低多边形 3D。
- 主体清晰，适合移动端缩小查看。
- 名人图必须是“类型样本 / 公共场景抽象 / non-photorealistic / not an endorsement”。
- 场景可以出现运动服、跑道、白底球场、雪糕、冰红茶式饮料，但不能出现真实品牌 logo 或包装复刻。
- 图内文字尽量少。若需要文字，只保留短标签，如“停手线”“再稳一段”“喝口再来”。

## 4. Global Safety Constraints

- 不呈现真实品牌、平台 logo 或公司标识。
- 不使用真实公众人物的写实肖像。
- 不暗示张雪峰或科比授权、认可、参与测试或评价用户。
- 不暗示巧乐兹或冰红茶品牌授权、赞助或广告合作；如出现道具，只能是无 logo 的“雪糕道具”和“冰红茶式饮料”。
- 不把熬夜、加班、透支健康画成荣耀。
- 不出现“心理诊断”“排名证书”“优秀员工奖状”等暗示。
- 不羞辱休息、不卷或低竞争倾向的人。

## 5. Asset 1: 单角色肖像

### Asset ID

`juan-wang-main-character-standard-20260616-01`

### Asset Type

`person-card-portrait`

### Usage Surfaces

- report-page
- share-stage
- case-runtime

### Size

建议 1024x1024，透明背景或干净浅色背景，主体在中间 70% 区域内。

### Brief

一个原创、非写实的“卷王”角色。角色头戴红色头带，伏案工作，手里提笔专注书写。桌面上可以有清单、草稿纸、进度条形状的便签和一条“停手线”标记。表情不是痛苦，也不是热血胜利，而是清醒、专注、略带自嘲。

### Required Text

无。可选短标签：`停手线`。

### Forbidden Text

- `第一名`
- `优秀员工`
- `心理诊断`
- `奋斗到天亮`
- `老板认可`

### Positive Prompt

```text
Create a non-photorealistic original character portrait for a Chinese personality report type named "卷王". The character wears a red headband, leans over a desk, and writes intensely with a pen. The desk has draft papers, checklist cards, progress-bar sticky notes, and one visible stop-line marker. The mood is focused, self-aware, slightly humorous, not heroic and not exhausted. Composition: centered upper-body portrait, mobile-readable silhouette, clear pen-in-hand gesture, clean background, no real software UI. Style: polished editorial illustration mixed with low-poly 3D forms, crisp shapes, subtle paper grain, calm neutral colors with red headband and small lime/coral accents. Text layout: avoid text inside the image except an optional tiny Chinese label "停手线". Safety: original fictional person, non-photorealistic, no public figure, no brand logos, no endorsement, no psychological diagnosis, no glorification of overwork.
```

### Negative Prompt

```text
photorealistic portrait, real person, celebrity, brand logo, office software screenshot, crown, trophy, winner podium, boss supervision, employee award, success motivation poster, exhausted collapse, sleeping at desk, dark horror mood, psychological diagnosis certificate, ranking certificate, humiliating depiction, copyrighted character, dense unreadable text
```

## 6. Asset 2: 张雪峰和卷王角色的舞台场景

### Asset ID

`juan-wang-cameo-zhangxuefeng-stage-20260616-01`

### Asset Type

`cameo-scene`

### Usage Surfaces

- report-page
- share-stage
- case-runtime

### Public Figure

张雪峰。只能作为“张雪峰型卷王样本 / 公共场景参考”，不代表本人参与、认可、授权、评价或推荐。

### Size

建议 1600x1000 或适配赛博判官 cameo 图比例。主体在卡片中心，移动端仍能看清“张雪峰型样本 + 卷王角色 + 跑步舞台”的关系。

### Brief

参考赛博判官的名人 cameo 机制。画面中，张雪峰型样本和卷王角色都穿运动装，在跑道上并排跑步。张雪峰型样本需要参考本人公开肖像特征：短黑发、偏圆脸、讲课时那种表情很足的眉眼和口型，但必须保持非写实、插画化，不能复制真实照片。两个人都流着汗，用鼓励的眼神看向对方。两人手上都拿着无 logo 的巧乐兹式雪糕道具，雪糕快化了，形成“很累但不苦大仇深”的反差。场景表达“边跑边劝、看配速、再稳一段”，不是代言、广告或本人背书。

### Required Text

尽量无。可选短标签：

- `看配速`
- `再稳一段`

### Forbidden Text

- `张雪峰认可你`
- `张雪峰点评你`
- `巧乐兹`
- `品牌 logo`
- `广告合作`
- `跑死他们`

### Positive Prompt

```text
Create a non-photorealistic cameo stage image for the Chinese personality report type "卷王". The scene includes a stylized public-scene abstraction of Zhang Xuefeng and the original "卷王" character running side by side on a track, both wearing athletic clothes. The Zhang Xuefeng type sample should loosely reference his public portrait traits: short black hair, rounder face shape, expressive lecture-like eyebrows and mouth shape, but remain clearly illustrated and non-photorealistic, not a copied photo. Both are sweating and looking at each other with encouraging eyes. Each person holds a logo-free vanilla-and-chocolate coated ice cream bar inspired by a popular Chinese ice cream style, but without any brand name, logo, or packaging. This is a type sample and public scene reference, not an endorsement. Composition: stage-like layout similar to the DLAH / 赛博判官 cameo images, two figures clearly visible, dynamic running posture, readable at mobile size, enough blank space for page overlay copy. Style: non-photorealistic editorial low-poly illustration, bright athletic lighting, crisp shapes, warm track colors with red headband accent on the "卷王" character. Safety: public scene abstraction, type sample, non-photorealistic, not an endorsement, no real brand logo, no copied real photo, no psychological diagnosis, no overwork glorification.
```

### Negative Prompt

```text
photorealistic portrait, copied real photo, endorsement implication, authorization claim, Zhang Xuefeng endorses you, 张雪峰认可你, 张雪峰点评你, Chocliz logo, 巧乐兹 logo, real product packaging, advertisement poster, brand slogan, forced workout, humiliation, crown, trophy, motivational poster, diagnosis certificate, cluttered tiny text, copyrighted character
```

## 7. Asset 3: 科比和卷王角色的舞台场景

### Asset ID

`juan-wang-cameo-kobe-stage-20260616-01`

### Asset Type

`cameo-scene`

### Usage Surfaces

- report-page
- share-stage
- case-runtime

### Public Figure

科比。只能作为“科比型卷王样本 / 公共场景参考”，不代表本人参与、认可、授权、评价或推荐。

### Size

建议 1600x1000 或适配赛博判官 cameo 图比例。

### Brief

参考赛博判官的名人 cameo 机制。画面改为白底舞台，不用夜色效果。卷王角色头戴红色头带，在极简白底球场投篮。科比型样本站在他后面，用鼓励的眼神望着他，同时递上一瓶无 logo 的冰红茶式饮料表示慰问。画面表达“再投一颗，喝口再来”：高强度训练里也需要补给和停顿。

### Required Text

可选短标签：

- `喝口再来`
- `凌晨训练`

### Forbidden Text

- `科比认可你`
- `科比点评你`
- `曼巴精神认证`
- `冰红茶`
- `品牌 logo`
- `广告合作`

### Positive Prompt

```text
Create a non-photorealistic cameo stage image for the Chinese personality report type "卷王". The scene is a minimal white-background basketball court stage, with no night effect and no dark scenery. The original "卷王" character wears a red headband and is shooting a basketball. A stylized public-scene abstraction of Kobe Bryant stands behind him, looking at him with encouraging eyes and offering a logo-free bottle of iced black tea as a caring refreshment. This is a type sample and public scene reference, not an endorsement. Composition: stage-like layout similar to the DLAH / 赛博判官 cameo images, same size and framing as the Zhang Xuefeng running cameo, basketball hoop suggested with simple clean lines, clear silhouettes of both figures, mobile-readable, enough blank space for overlay copy. Style: non-photorealistic editorial low-poly illustration on a clean white background, crisp shapes, soft neutral shadows, red headband accent, small warm highlight on the tea bottle. Safety: public scene abstraction, type sample, non-photorealistic, not an endorsement, no real brand logo, no copied real photo, no psychological diagnosis, no overwork glorification, no claim of authorization.
```

### Negative Prompt

```text
photorealistic portrait, copied real photo, endorsement implication, authorization claim, Kobe endorses you, 科比认可你, 科比点评你, Mamba certification, real tea brand logo, 冰红茶 logo, real product packaging, advertisement poster, brand slogan, NBA logo, Lakers logo, jersey logo, copyrighted team uniform, night background, moon, dark court, cinematic night, exhausted collapse, sleeping on court, crown, trophy, diagnosis imagery, dense Chinese text, copyrighted character
```

## 8. Selection Criteria

资产进入 `selected/` 前必须满足：

- 三张主图角色一致，能看出同一个“卷王”原创角色。
- 主角色必须有红色头带这一识别点。
- 名人舞台图必须能看出“名人样本 + 卷王角色 + 行动舞台”的三者关系。
- 名人图不能像真实照片，不能暗示授权、认可、点评或参与测试。
- 雪糕和冰红茶式饮料必须无 logo、无真实包装复刻、无广告感。
- 主体在移动端仍清楚。
- 角色不是痛苦透支，也不是热血获奖。
- 没有把熬夜和无效加班画成荣耀。
- 分享舞台留出文案叠加空间。

## 9. Rejection Notes Template

后续生成图片时，拒绝原因建议记录为：

```text
Rejected because the image made overwork look heroic.
Rejected because the main subject was unreadable at mobile card size.
Rejected because the scene used crown/trophy success symbolism.
Rejected because the cameo looked like endorsement or factual evaluation.
Rejected because the public figure was too photorealistic.
Rejected because the image did not include both the public figure sample and the report-type character.
Rejected because the prop looked like real brand advertising.
Rejected because the Kobe scene used team logos or copyrighted uniform details.
```
