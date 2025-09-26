class PostsController < ApplicationController

	def index
		@posts = Post.all

		render json: @posts
	end

	def create
		@post = Post.new(post_params)

		if @post.save
			render json: @post, status: :created
		else
			render json: { errors: @post.errors.full_messages }, status: :unprocessable_entity
		end
	end

	def show
		id = params[:id]
		@post = Post.find(id)

		render json: @post
	end
	
	private

	def post_params
		params.require(:post).permit(:title, :body)
	end
end
