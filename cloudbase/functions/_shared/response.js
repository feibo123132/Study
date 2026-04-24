function success(data = {}, message = "") {
  return { success: true, data, message };
}

function failure(error, message = "操作失败") {
  return {
    success: false,
    error: error instanceof Error ? error.message : String(error || "UNKNOWN_ERROR"),
    message
  };
}

module.exports = { success, failure };
