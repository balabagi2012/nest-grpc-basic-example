export interface GetUserParamType {
    id: string;
}

export interface GetUserResponse {
    id: string;
    name: string;
    email: string;
}

export interface UserGrpcService {
    GetUser(data: GetUserParamType): Promise<GetUserResponse>;
}
