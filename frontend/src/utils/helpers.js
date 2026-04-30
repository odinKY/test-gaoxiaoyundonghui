export const extractApiArray = (response) => {
  // 如果直接是数组，返回数组
  if (response && Array.isArray(response)) {
    return response;
  }
  // 如果是 Result 对象结构 {code, message, data, timestamp}
  if (response && response.data !== undefined) {
    if (Array.isArray(response.data)) {
      return response.data;
    }
  }
  return [];
};

export const showSuccess = (setSuccess, message) => {
  setSuccess(message);
  setTimeout(() => setSuccess(''), 3000);
};
