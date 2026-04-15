class ApiResponse {
  constructor(
    statusCode = 200,
    message = "Success",
    data = null,
    success = true,
  ) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.success = success;
  }
}

export default ApiResponse;