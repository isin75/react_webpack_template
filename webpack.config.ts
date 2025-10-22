import { buildWebpack } from './config/build/buildWebpack'
import { BuildMode, BuildPaths } from './config/build/types/types'
import { Configuration } from 'webpack'
const path = require('path')

interface Env {
	mode: BuildMode
	analyzer?: boolean
	port: number
}

export default (env: Env) => {
	const paths: BuildPaths = {
		entry: path.resolve(__dirname, 'src', 'index.tsx'),
		output: path.resolve(__dirname, 'dist'),
		html: path.resolve(__dirname, 'public', 'index.html'),
		src: path.resolve(__dirname, 'src'),
	}

	const config: Configuration = buildWebpack({
		port: env.port ?? 8080,
		mode: env.mode ?? 'development',
		path: paths,
		analyzer: env.analyzer,
	})

	return config
}
