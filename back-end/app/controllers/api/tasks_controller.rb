class Api::TasksController < ApplicationController
  
  def index
    render json: Task.all
  end

  def destroy
  end
end
