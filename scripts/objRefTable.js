const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.Sin,
		C3.Behaviors.solid,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.Compare
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{Jogador: 0},
	{Senóide: 0},
	{coletável: 0},
	{Sólido: 0},
	{Inimigo: 0},
	{limbo: 0},
	{plataforma_fixa: 0},
	{plaforma_fixa2: 0},
	{Âncora: 0},
	{parabéns: 0},
	{perdeu: 0},
	{pontos: 0},
	{plataforma_movel: 0},
	{plataforma_fixa4: 0},
	{contagemdepontos: 0}
];

self.InstanceType = {
	Jogador: class extends self.ISpriteInstance {},
	coletável: class extends self.ISpriteInstance {},
	Inimigo: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	plataforma_fixa: class extends self.ISpriteInstance {},
	plaforma_fixa2: class extends self.ISpriteInstance {},
	parabéns: class extends self.ITextInstance {},
	perdeu: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	plataforma_movel: class extends self.ISpriteInstance {},
	plataforma_fixa4: class extends self.ISpriteInstance {}
}