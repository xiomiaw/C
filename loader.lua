-- Loader ZpandaLV (repo GitHub private, script hanya lewat Vercel).
local URL = "https://load-eta-drab.vercel.app/z"

local src
for _ = 1, 3 do
	local ok, hasil = pcall(game.HttpGet, game, URL)
	if ok and type(hasil) == "string" and #hasil > 1000 then
		src = hasil
		break
	end
	task.wait(1)
end

if not src then
	warn("[Zpanda] gagal mengunduh script, coba lagi nanti")
	return
end

local fn, err = loadstring(src)
if not fn then
	warn("[Zpanda] error kompilasi: " .. tostring(err))
	return
end

fn()
