interface IClientConfig {
  host: string;
  nodeRedHost: string;
}

const clientConfig: IClientConfig = {
  host: process.env.API_HOST || '',
  nodeRedHost: process.env.NODERED_API_HOST || '',
};

export default clientConfig;
