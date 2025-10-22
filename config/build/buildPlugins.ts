import webpack, { Configuration } from 'webpack'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import { BuildOptions } from './types/types'
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer'
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'
import RefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin'

export function buildPlugins({
	mode,
	path,
	analyzer,
}: BuildOptions): Configuration['plugins'] {
	const isDev = mode === 'development'

	const plugins: Configuration['plugins'] = [
		new HtmlWebpackPlugin({
			template: path.html,
		}),
		new ForkTsCheckerWebpackPlugin(),
	]

	if (isDev) {
		plugins.push(new webpack.ProgressPlugin(), new RefreshWebpackPlugin())
	} else {
		plugins.push(
			new MiniCssExtractPlugin({
				filename: 'css/[name].[contenthash:8].css',
				chunkFilename: 'css/[name].[contenthash:8].css',
			}),
			analyzer ? new BundleAnalyzerPlugin() : ''
		)
	}
	return plugins
}
