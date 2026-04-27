# Amazon 市场分析工作台

这是一个可直接打开的 Amazon 同类产品调研项目原型。用户输入目标产品 ASIN 后，可以基于目标产品和竞品数据生成市场概览、竞品列表和 Markdown 调研报告。

## 当前功能

- 指定目标 ASIN、站点和目标图片 URL。
- 展示目标产品的基础信息、图片、类目、BSR 排名、价格、月销量、月销售额、评分、评论、品牌、卖家和店铺注册地址。
- 展示同类产品的图片、ASIN、价格、标题、BSR 排名、类目、月销量、月销售额、评分、评论数、链接、品牌、卖家、店铺注册地址。
- 使用标题、类目、价格和评分计算竞品相似度。
- 支持相似度滑块筛选竞品。
- 支持卡片视图、表格视图和报告视图。
- 支持导入 CSV 数据。
- 支持复制或下载 Markdown 调研报告。

## 使用方式

直接用浏览器打开：

```text
index.html
```

也可以在项目目录启动一个静态服务器：

```bash
python3 -m http.server 5173
```

然后访问：

```text
http://localhost:5173
```

## CSV 字段

项目已包含一个示例文件：

```text
sample-products.csv
```

导入 CSV 时建议包含以下表头：

```csv
asin,marketplace,title,price,rating,reviews,brand,seller,storeAddress,category,categoryPath,bsrRank,monthlySales,monthlyRevenue,image,link
```

最少字段建议包含：

```csv
asin,title,price,rating,reviews,brand,seller,storeAddress,category,bsrRank,monthlySales,monthlyRevenue,image,link
```

## 生产环境数据接入建议

Amazon 商品、卖家和图片数据建议通过合规数据源接入，例如：

- Amazon Product Advertising API
- Keepa API
- Helium 10、Jungle Scout、卖家精灵等第三方数据服务
- 企业自有 ERP、广告报表、订单和评论数据

不建议直接无授权抓取 Amazon 页面。真实上线时应保留数据源、采集时间、站点、币种、数据授权范围和错误重试日志。

## 后续扩展

- 增加后端数据连接器，将 ASIN 查询映射到合规 API。
- 增加图片相似度模型，用主图、辅图、场景图做视觉维度竞品聚类。
- 增加 BSR、类目排名、Buy Box、FBA/FBM、优惠券和广告位监控。
- 增加报告模板，输出 Word、PDF 或 PPT。
- 增加定时任务，持续追踪竞品价格和评论增长。
