defmodule BackendWeb.Plugs.RequireOwnerToken do
  import Plug.Conn
  import Phoenix.Controller

  def init(opts), do: opts

  def call(conn, _opts) do
    expected_token = Application.get_env(:backend, :owner_token)

    case get_req_header(conn, "x-owner-token") do
      [^expected_token] ->
        conn

      _ ->
        conn
        |> put_status(:unauthorized)
        |> json(%{error: "Unauthorized: missing or invalid owner token"})
        |> halt()
    end
  end
end
