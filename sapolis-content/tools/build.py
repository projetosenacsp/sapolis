# -*- coding: utf-8 -*-
"""
Monta o banco de conteúdo da SApólis a partir dos módulos de lote e valida tudo.
Uso: python -X utf8 build.py   (a partir de sapolis-content/tools)
Se qualquer verificação falhar, nada é gravado.
"""
import json, os, sys, collections, subprocess, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from core import build, Err, need, DISC, MECH_FILE, SOURCES, DATE, MECHANICS
import lote1_mat_a, lote1_mat_b, lote1_fis

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOTS = {"lote-1": [lote1_mat_a.M, lote1_mat_b.M, lote1_fis.M]}

# lista canônica das 100 missões: número global → disciplina (ordem e distribuição do pedido)
CANON = {}
for disc, a, b in [("matematica", 1, 15), ("fisica", 16, 25), ("quimica", 26, 35), ("biologia", 36, 47), ("historia", 48, 59),
                   ("geografia", 60, 71), ("portugues", 72, 85), ("redacao", 86, 100)]:
    for n in range(a, b + 1): CANON[n] = disc
CANON_IDS = {f"sapolis.mission.{d}.{n:03d}" for n, d in CANON.items()}
TITLES = {1: "A Matemática das Construções", 2: "O Desconto do Mercado Municipal", 3: "A Rota do Transporte Público", 4: "A Matemática da Água",
          5: "Juros no Orçamento Estudantil", 6: "A Matemática das Vacinas", 7: "O Mapa da Cidade", 8: "A Probabilidade do Jogo",
          9: "A Estatística das Notas", 10: "A Função do Crescimento", 11: "A Curva da Bicicleta", 12: "A Energia da Conta de Luz",
          13: "A Geometria do Ibirapuera", 14: "A Matemática da Alimentação", 15: "O Desafio da Feira", 16: "A Física do Transporte Urbano",
          17: "A Força do Skate", 18: "A Energia do Elevador", 19: "A Física do Sol", 20: "O Som na Estação da Luz"}

def main():
    specs = {}
    for lot, mods in LOTS.items():
        for mod in mods:
            for n, s in mod.items():
                need(n not in specs, f"missão {n} definida duas vezes"); specs[n] = (lot, s)
    missions, cards, games, chals, plans = [], [], [], [], []
    for n in sorted(specs):
        lot, s = specs[n]
        need(CANON[n] == s["discipline"], f"missão {n}: disciplina {s['discipline']} diverge da lista ({CANON[n]})")
        if n in TITLES: need(s["title"] == TITLES[n], f"missão {n}: título diverge da lista original")
        m, f, g, a, r = build(n, s); m["lot"] = lot
        missions.append(m); cards += f; games += g; chals.append(a); plans.append(r)
    # ---------- verificações globais ----------
    ids = [x["id"] for x in missions + cards + games + chals + plans]
    dup = [k for k, v in collections.Counter(ids).items() if v > 1]; need(not dup, f"IDs repetidos: {dup}")
    known = set(ids) | CANON_IDS
    for m in missions:
        for ref in m["flashcards"] + m["mini_games"] + [m["application_challenge"]["id"], m["review_plan"]["id"]]:
            need(ref in known, f"{m['id']}: referência quebrada {ref}")
        for st in m["steps"]:
            if st["activity_id"]: need(st["activity_id"] in known, f"{m['id']}: etapa aponta para atividade inexistente")
        lp = m["learning_progression"]
        for ref in lp["prerequisites"] + [lp["next_recommended"], lp["harder_challenge"]]:
            need(ref in CANON_IDS, f"{m['id']}: progressão aponta para missão fora da lista: {ref}")
            need(ref != m["id"], f"{m['id']}: progressão aponta para si mesma")
        for s in m["sources"]: need(s["url"] in {v["url"] for v in SOURCES.values()}, f"{m['id']}: fonte fora do registro verificado")
    # sem textos repetidos entre missões (evita reaproveitamento superficial)
    fronts = collections.Counter(c["front"].lower() for c in cards); rep = [k for k, v in fronts.items() if v > 1]
    need(not rep, f"flashcards com frente repetida: {rep}")
    # ---------- validação contra os esquemas JSON (../schema) ----------
    from schemacheck import errors as sch_err
    SCH = {k: json.load(open(os.path.join(ROOT, 'schema', k + '.schema.json'), encoding='utf-8')) for k in ('mission', 'flashcard', 'game')}
    for kind, items in (('mission', missions), ('flashcard', cards), ('game', games)):
        for it in items:
            e = sch_err(json.loads(json.dumps(it)), SCH[kind]); need(not e, f"{it['id']}: esquema {kind}: {e[:3]}")
    # ---------- gravação ----------
    def dump(rel, obj):
        p = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
        txt = json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False)
        json.loads(txt)  # sanidade
        open(p, "w", encoding="utf-8", newline="\n").write(txt + "\n"); return p
    written = []
    by_disc = collections.defaultdict(list); fc_disc = collections.defaultdict(list)
    for m in missions: by_disc[m["discipline"]].append(m)
    for c in cards: fc_disc[c["discipline"]].append(c)
    for d, (fname, _) in DISC.items():
        if by_disc[d]:
            written.append(dump(f"missions/{fname}.json", by_disc[d])); written.append(dump(f"flashcards/{fname}.json", fc_disc[d]))
    by_mech = collections.defaultdict(list)
    for g in games: by_mech[g["mechanic"]].append(g)
    for mech, fname in MECH_FILE.items(): written.append(dump(f"mini-games/{fname}.json", by_mech[mech]))
    written.append(dump("assessment/application-challenges.json", chals))
    written.append(dump("assessment/review-plans.json", plans))
    # metadados
    used = collections.defaultdict(list)
    for m in missions:
        for s in m["sources"]: used[s["url"]].append(m["id"])
    written.append(dump("metadata/sources.json", [dict(key=k, **{kk: vv for kk, vv in v.items()}, consulted_at=DATE,
                                                       used_by=used.get(v["url"], []), verification="pagina_acessada_e_fato_conferido") for k, v in SOURCES.items()]))
    written.append(dump("metadata/licenses.json", {
        "conteudo_textual": {"classification": "ORIGINAL", "status": "PENDENTE_REVISAO",
                             "notes": "Redigido para a SApólis com apoio de IA. Revisão humana de originalidade e de direitos pendente antes da publicação."},
        "imagens": {"status": "nenhuma imagem incluída", "notes": "Todas as missões usam texto e dados; campo image.required = false."},
        "fontes_de_verificacao": [{"url": v["url"], "license": v["license"], "commercial_use": v["commercial_use"],
                                   "uso": "somente verificação de fatos; nenhum texto reproduzido"} for v in SOURCES.values()],
        "nao_verificadas_e_nao_citadas": [
            {"url": "https://basenacionalcomum.mec.gov.br/", "motivo": "HTTP 403 na consulta automatizada em " + DATE},
            {"url": "https://butantan.gov.br/", "motivo": "HTTP 403 na consulta automatizada em " + DATE},
            {"url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/nova-rotulagem-nutricional-entra-em-vigor", "motivo": "HTTP 404 em " + DATE}]}))
    written.append(dump("metadata/curriculum-map.json", [
        {"mission_id": m["id"], "enem_area": m["enem_area"], "competency_text": m["competency"], "skill_text": m["skill"],
         "official_competency_code": None, "official_skill_code": None,
         "status": "pendente: códigos da Matriz de Referência do INEP ainda não atribuídos por especialista"} for m in missions]))
    counts = dict(missions=len(missions), flashcards=len(cards), mini_games=len(games), application_challenges=len(chals), review_plans=len(plans),
                  mini_games_by_mechanic={k: len(v) for k, v in sorted(by_mech.items())})
    numeric = sum(1 for a in chals if a.get("math_check")) + sum(1 for g in games if g["mechanic"] == "desafio_relampago" for q in g["data"]["questions"] if q.get("math_check"))
    written.append(dump("metadata/validation-report.json", {
        "generated_at": DATE, "lots": list(LOTS), "mission_numbers": sorted(specs), "counts": counts,
        "automated_checks_passed": [
            "JSON válido (gravado e relido; sem NaN/Infinity; sem comentários)", "IDs únicos em todo o banco",
            "Campos obrigatórios presentes em missões, flashcards, minijogos, desafios e planos", "Missões, flashcards e minijogos válidos contra schema/*.schema.json (validador próprio, subconjunto do JSON Schema)",
            "Referências íntegras: etapas → atividades; missão → flashcards, minijogos, desafio e plano; progressão → lista canônica das 100 missões",
            "Mecânica compatível com os dados (pares, eventos ordenáveis sem empate, lacunas, 1 conclusão correta, 4 alternativas distintas, opção adequada)",
            "Ordem correta da linha do tempo e peças do monte derivadas dos próprios dados (fonte única)",
            f"{numeric} respostas numéricas recalculadas automaticamente e iguais ao gabarito",
            "5 flashcards por missão, com pelo menos 3 tipos de raciocínio", "Pelo menos 2 minijogos de mecânicas diferentes por missão",
            "Instruções de minijogo com até 14 palavras", "Duração entre 15 e 35 minutos", "Títulos e disciplinas iguais à lista original",
            "Fontes citadas pertencem ao registro de fontes conferidas"],
        "not_verified": ["Revisão pedagógica humana (todas as missões: pendente)", "Revisão de originalidade e de direitos por pessoa (pendente)",
                         "Fatos conferidos em Wikipédia são fonte secundária: confirmar em fonte institucional",
                         "Códigos oficiais de competência e habilidade do INEP (pendente)",
                         "Mecânicas laboratorio_de_decisoes e desafio_relampago não têm componente no Lab: dependem de implementação ou adaptação"],
        "status_publicacao": "rascunho"}))
    print(json.dumps(counts, ensure_ascii=False))
    print("arquivos:", len(written))

if __name__ == "__main__":
    try:
        main()
    except Err as e:
        print("FALHA NA VALIDAÇÃO — nada foi gravado:", e); sys.exit(1)
