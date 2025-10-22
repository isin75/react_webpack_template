export interface BuildPaths {
	entry: string
	output: string
	html: string
	src: string
}

export type BuildMode = 'development' | 'production'

export interface BuildOptions {
	port: number
	path: BuildPaths
	mode: BuildMode
	analyzer?: boolean
}
