export const extractApiArray = (response) => {
  console.log('extractApiArray输入:', response);
  // 如果直接是数组，返回数组
  if (response && Array.isArray(response)) {
    console.log('直接返回数组:', response);
    return response;
  }
  // 如果是 Result 对象结构 {code, message, data, timestamp}
  if (response && response.data !== undefined) {
    if (Array.isArray(response.data)) {
      console.log('返回Result.data数组:', response.data);
      return response.data;
    }
  }
  console.log('返回空数组');
  return [];
};

export const showSuccess = (setSuccess, message) => {
  setSuccess(message);
  setTimeout(() => setSuccess(''), 3000);
};
