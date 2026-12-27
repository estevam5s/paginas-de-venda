/** Site estático. '/_v' separa os arquivos daqui dos '/_next' dos sistemas que moram no mesmo endereço. */
export default { output: 'export', assetPrefix: '/_v', trailingSlash: true, reactStrictMode: true, turbopack: { root: import.meta.dirname } }
