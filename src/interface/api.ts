import { IpLookupData } from ".";

export interface BaseResponse {
  statusCode: number;
  message: string;
}

export interface CreateUserPayload {
  masterKey?: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  ipInfo?: IpLookupData;
}

export interface CreateUserResponse extends BaseResponse {
  dataKey: string;
  userKey: string;
  isLoggedIn: number;
  brand: string;
  language: string;
}

export interface RegisterPayload {
  mobile: string;
  email: string;
  name: string;
  code: string;
  token: string;
}

export interface VerifyOtpResponse extends BaseResponse {
  token: string;
  reward:string
}

export interface RegisterResponse extends BaseResponse {
  // accessToken: string;
    statusCode: number;
  message: string;
}
