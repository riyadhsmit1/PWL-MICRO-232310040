import axios, {
  AxiosRequestConfig,
  Method
} from "axios";


type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};


const RequestAPI = async <T>(
  method: Method,
  url: string,
  headers?: Record<string, string>,
  data?: any
): Promise<ApiResponse<T>> => {

  try {

    const config: AxiosRequestConfig = {
      method,
      url,
      headers,
      data,
    };


    const response = await axios(config);


    return {
      success: true,
      message: "Success",
      data: response.data,
    };


  } catch (error: any) {

    return {
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
      data: {} as T,
    };

  }

};


export { RequestAPI };