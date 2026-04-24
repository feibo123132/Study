# CloudBase 云存储说明

第一版前端只实现上传 UI 与文件记录。真实接入时建议：

1. 前端通过 CloudBase JS SDK 上传到云存储。
2. 上传后调用 `dailyReview_uploadNote` 保存文件记录。
3. 文件记录必须包含 `userId`、`dailyReviewId`、`fileId`、`fileUrl`、`fileType`、`originalFilename`。
4. OCR 状态通过 `processingStatus` 跟踪：`pending`、`processing`、`completed`、`failed`。
