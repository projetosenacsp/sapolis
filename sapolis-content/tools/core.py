# -*- coding: utf-8 -*-
"""
SApólis · gerador do banco de missões (núcleo).
O conteúdo é escrito à mão nos módulos lote*_*.py; este núcleo monta os objetos,
gera IDs estáveis, valida tudo e grava JSON. Nenhum arquivo é gravado se houver erro.
"""
import json, math, os, re

DATE = "2026-11-30"
VERSION = "1.0.0"
DISC = {
    "matematica": ("mathematics", "matematica_e_suas_tecnologias"),
    "fisica": ("physics", "ciencias_da_natureza_e_suas_tecnologias"),
    "quimica": ("chemistry", "ciencias_da_natureza_e_suas_tecnologias"),
    "biologia": ("biology", "ciencias_da_natureza_e_suas_tecnologias"),
    "historia": ("history", "ciencias_humanas_e_suas_tecnologias"),
    "geografia": ("geography", "ciencias_humanas_e_suas_tecnologias"),
    "portugues": ("languages", "linguagens_e_suas_tecnologias"),
    "redacao": ("essay", "redacao"),
}
MECHANICS = ["conecte_as_ideias", "linha_do_tempo_viva", "monte_o_conhecimento", "investigacao_enem",
             "desafio_relampago", "quebra_cabeca_historico", "cartas_do_conhecimento",
             "laboratorio_de_decisoes", "missao_cooperativa"]
MECH_FILE = {"conecte_as_ideias": "matching", "linha_do_tempo_viva": "timeline", "monte_o_conhecimento": "knowledge-builder",
             "investigacao_enem": "investigation", "desafio_relampago": "quick-challenge",
             "quebra_cabeca_historico": "historical-puzzle", "laboratorio_de_decisoes": "decision-lab",
             "missao_cooperativa": "cooperative"}
REASONING = {"compreensao_conceitual", "interpretacao", "aplicacao", "comparacao", "causa_e_consequencia",
             "identificacao_de_erros"}
DIFF = {"basico", "medio", "avancado"}
XP = {"basico": 80, "medio": 100, "avancado": 120}

# ---------- fontes: somente URLs abertas e conferidas em 2026-11-30 (ver metadata/validation-report.json) ----------
WIKI_LIC = dict(license="CC BY-SA 4.0 (texto da Wikipédia; conferir no rodapé da página)", commercial_use="permitido",
                attribution_required=True, adaptation_allowed="sim")
GOV_LIC = dict(license="Não informada na página consultada", commercial_use="a_verificar",
               attribution_required=True, adaptation_allowed="a_verificar")
SOURCES = {
    "inep_matriz": dict(title="Matrizes de Referência do Enem", author=None, institution="INEP",
                        url="https://www.gov.br/inep/pt-br/centrais-de-conteudo/acervo-linha-editorial/publicacoes-institucionais/avaliacoes-e-exames-da-educacao-basica/matrizes-de-referencia-enem",
                        **GOV_LIC, use="referência de competências; nenhum texto reproduzido"),
    "wiki_copan": dict(title="Edifício Copan", author=None, institution="Wikipédia (fonte secundária)",
                       url="https://pt.wikipedia.org/wiki/Edif%C3%ADcio_Copan", **WIKI_LIC,
                       use="verificação de fato: projeto de Oscar Niemeyer; Av. Ipiranga, centro; linhas sinuosas"),
    "wiki_mercado": dict(title="Mercado Municipal de São Paulo", author=None, institution="Wikipédia (fonte secundária)",
                         url="https://pt.wikipedia.org/wiki/Mercado_Municipal_de_S%C3%A3o_Paulo", **WIKI_LIC,
                         use="verificação de fato: inaugurado em 25 de janeiro de 1933"),
    "wiki_tiete": dict(title="Rio Tietê", author=None, institution="Wikipédia (fonte secundária)",
                       url="https://pt.wikipedia.org/wiki/Rio_Tiet%C3%AA", **WIKI_LIC,
                       use="verificação de fato: nasce em Salesópolis, corre para o interior e deságua no rio Paraná"),
    "wiki_ibirapuera": dict(title="Parque Ibirapuera", author=None, institution="Wikipédia (fonte secundária)",
                            url="https://pt.wikipedia.org/wiki/Parque_Ibirapuera", **WIKI_LIC,
                            use="verificação de fato: inaugurado em 1954 com 158 hectares, marco do IV Centenário"),
    "wiki_luz": dict(title="Estação da Luz", author=None, institution="Wikipédia (fonte secundária)",
                     url="https://pt.wikipedia.org/wiki/Esta%C3%A7%C3%A3o_da_Luz", **WIKI_LIC,
                     use="verificação de fato: prédio construído entre 1895 e 1901; abriga o Museu da Língua Portuguesa"),
    "wiki_metro": dict(title="Metropolitano de São Paulo", author=None, institution="Wikipédia (fonte secundária)",
                       url="https://pt.wikipedia.org/wiki/Metr%C3%B4_de_S%C3%A3o_Paulo", **WIKI_LIC,
                       use="verificação de fato: início de funcionamento em 14 de setembro de 1974"),
    "wiki_som": dict(title="Velocidade do som", author=None, institution="Wikipédia (fonte secundária)",
                     url="https://pt.wikipedia.org/wiki/Velocidade_do_som", **WIKI_LIC,
                     use="verificação de fato: cerca de 343 m/s no ar a 20 °C"),
    "aneel_bandeiras": dict(title="Bandeiras Tarifárias", author=None, institution="ANEEL",
                            url="https://www.gov.br/aneel/pt-br/assuntos/tarifas/bandeiras-tarifarias", **GOV_LIC,
                            use="verificação de fato: o sistema sinaliza ao consumidor o custo real da geração de energia"),
}

def src(key):
    s = dict(SOURCES[key]); s.pop("use", None); s["consulted_at"] = DATE; return s

class Err(Exception):
    pass

def need(cond, msg):
    if not cond:
        raise Err(msg)

# ---------- validação por mecânica ----------
def check_game(g):
    m, d, gid = g["mechanic"], g["data"], g["id"]
    need(m in MECHANICS and m != "cartas_do_conhecimento", f"{gid}: mecânica inválida para minijogo: {m}")
    if m == "conecte_as_ideias":
        P = d["pairs"]; need(3 <= len(P) <= 6, f"{gid}: 3 a 6 pares")
        for p in P: need(all(p.get(k) for k in ("concept", "relation", "explanation")), f"{gid}: par incompleto")
        need(len({p["relation"].lower() for p in P}) == len(P), f"{gid}: relações repetidas")
        need(len({p["concept"].lower() for p in P}) == len(P), f"{gid}: conceitos repetidos")
        need(d.get("hint"), f"{gid}: sem dica")
    elif m == "linha_do_tempo_viva":
        E = d["events"]; need(4 <= len(E) <= 7, f"{gid}: 4 a 7 eventos")
        keys = [e["sort_key"] for e in E]; need(len(set(keys)) == len(keys), f"{gid}: chaves de ordem repetidas (ordem ambígua)")
        for e in E: need(all(k in e for k in ("label", "sort_key", "display", "explanation")), f"{gid}: evento incompleto")
        d["correct_order"] = [e["id"] for e in sorted(E, key=lambda e: e["sort_key"])]
    elif m == "monte_o_conhecimento":
        gaps = re.findall(r"\[([^\]]+)\]", d["template"]); need(len(gaps) >= 2, f"{gid}: mínimo de 2 lacunas")
        need(not ({x.lower() for x in d.get("distractors", [])} & {x.lower() for x in gaps}), f"{gid}: distrator igual a resposta")
        d["correct_order"] = gaps; d["pieces"] = sorted(set(gaps) | set(d.get("distractors", [])), key=str.lower)
        need(d.get("built_concept"), f"{gid}: sem conceito construído")
    elif m == "investigacao_enem":
        need(d.get("context") and d.get("question") and d.get("dataset"), f"{gid}: contexto, pergunta ou dados ausentes")
        need(d["dataset"].get("data_type") in ("real", "hipotetico"), f"{gid}: dataset sem data_type")
        ok = [o for o in d["options"] if o["correct"]]; need(len(ok) == 1, f"{gid}: deve haver exatamente 1 conclusão correta")
        need(len(d["options"]) >= 3, f"{gid}: mínimo de 3 conclusões")
        need(any(e["supports"] for e in d["evidences"]) and any(not e["supports"] for e in d["evidences"]),
             f"{gid}: precisa de evidências que sustentam e que não sustentam")
        for o in d["options"]: need(o.get("justification"), f"{gid}: conclusão sem justificativa")
    elif m == "desafio_relampago":
        Q = d["questions"]; need(3 <= len(Q) <= 5, f"{gid}: 3 a 5 questões")
        for i, q in enumerate(Q):
            need(len(q["options"]) == 4 and len(set(q["options"])) == 4, f"{gid} q{i+1}: 4 alternativas distintas")
            need(0 <= q["answer"] < 4, f"{gid} q{i+1}: gabarito fora das alternativas")
            need(q.get("explanation") and q.get("hint"), f"{gid} q{i+1}: sem explicação ou dica")
            if "calc" in q:  # recálculo automático do gabarito numérico
                v = q.pop("calc")(); txt = q["options"][q["answer"]]
                mt = re.match(r"\s*(-?\d[\d .]*(?:,\d+)?)", txt); need(mt, f"{gid} q{i+1}: alternativa sem número: {txt}")
                num = float(mt.group(1).replace(" ", "").replace(".", "").replace(",", "."))  # aceita "18 000", "0,5", "1.500"
                need(math.isclose(num, v, rel_tol=1e-6, abs_tol=1e-6), f"{gid} q{i+1}: gabarito {txt} ≠ recálculo {v}")
                q["math_check"] = "recalculado_automaticamente"
    elif m == "laboratorio_de_decisoes":
        need(d.get("scenario") and d.get("justification"), f"{gid}: cenário ou justificativa ausentes")
        O = d["options"]; need(3 <= len(O) <= 4, f"{gid}: 3 ou 4 opções")
        need(any(o["quality"] == "adequada" for o in O), f"{gid}: nenhuma opção adequada")
        for o in O: need(o["quality"] in ("adequada", "parcial", "inadequada") and o.get("consequence"), f"{gid}: opção incompleta")
    for k in ("title", "objective", "instructions", "feedback_correct", "feedback_incorrect", "completion_criteria"):
        need(g.get(k), f"{gid}: campo {k} vazio")
    need(len(g["instructions"].split()) <= 14, f"{gid}: instrução longa demais ({len(g['instructions'].split())} palavras)")

# ---------- montagem de uma missão ----------
def build(n, spec):
    disc = spec["discipline"]; fname, area = DISC[disc]
    mid = f"sapolis.mission.{disc}.{n:03d}"
    need(spec["difficulty"] in DIFF, f"{mid}: dificuldade inválida")
    need(15 <= spec["time"] <= 35, f"{mid}: duração fora de 15–35 min")
    # flashcards
    fcs = []
    need(len(spec["flashcards"]) == 5, f"{mid}: são 5 flashcards")
    for i, f in enumerate(spec["flashcards"], 1):
        front, back, expl, hint, diff, rt = f[:6]
        need(diff in DIFF and rt in REASONING, f"{mid} card {i}: dificuldade ou raciocínio inválido")
        fcs.append(dict(id=f"sapolis.flashcard.{disc}.{n:03d}.{i:02d}", mission_id=mid, discipline=disc, theme=spec["theme"],
                        front=front, back=back, explanation=expl, hint=hint, difficulty=diff, reasoning_type=rt,
                        verification_refs=f[6] if len(f) > 6 else ["revisao_pedagogica_pendente"],
                        review_suggestion=spec["review"]["on_difficulty"],
                        authorship="ORIGINAL (redigido com apoio de IA; revisão humana pendente)", review_status="pendente"))
    need(len({c["reasoning_type"] for c in fcs}) >= 3, f"{mid}: flashcards pouco variados (mín. 3 tipos de raciocínio)")
    # minijogos
    games = []
    need(len(spec["games"]) >= 2, f"{mid}: mínimo de 2 minijogos")
    need(len({g["mechanic"] for g in spec["games"]}) >= 2, f"{mid}: os minijogos devem ter mecânicas diferentes")
    for i, g in enumerate(spec["games"], 1):
        g = dict(g); g["id"] = f"sapolis.game.{disc}.{n:03d}.{i:02d}"; g["mission_id"] = mid
        if g["mechanic"] == "linha_do_tempo_viva":
            for k, e in enumerate(g["data"]["events"], 1): e["id"] = f"{g['id']}.e{k}"
        g.setdefault("points", 20); g["review_status"] = "pendente"
        check_game(g); games.append(g)
    # desafio de aplicação
    ap = dict(spec["application"]); apid = f"sapolis.challenge.{disc}.{n:03d}"
    calc = ap.pop("calc", None)
    if calc is not None:
        v = calc(); need(math.isclose(v, ap["expected_answer"]["value"], rel_tol=1e-9, abs_tol=1e-9),
                         f"{apid}: resposta {ap['expected_answer']['value']} ≠ recálculo {v}")
        ap["math_check"] = "recalculado_automaticamente"
    for k in ("statement", "data", "expected_answer", "criteria", "explanation", "hints", "common_errors"):
        need(ap.get(k), f"{apid}: campo {k} vazio")
    ap.update(id=apid, mission_id=mid, review_status="pendente",
              human_review_note="Resposta numérica conferida por recálculo; revisão pedagógica humana pendente." if calc else
              "Resposta aberta: a correção automática exige revisão humana.")
    rv = spec["review"]
    review_plan = dict(id=f"sapolis.review.{disc}.{n:03d}", mission_id=mid, skill=rv["skill"],
                       mastery_criteria="Pelo menos 4 de 5 flashcards marcados como “Acertei”, os 2 minijogos concluídos e o desafio de aplicação correto.",
                       triggers=[{"when": "flashcard marcado “Preciso revisar” ou erro no minijogo", "recommend": rv["on_difficulty"]},
                                 {"when": "erro no desafio de aplicação", "recommend": rv["on_application_error"]},
                                 {"when": "todos os critérios atendidos de primeira", "recommend": rv["on_mastery"]}],
                       schedule_days=[1, 3, 7], schedule_note="Intervalos propostos pela SApólis (não são norma oficial).",
                       activities_to_review=[c["id"] for c in fcs])
    # etapas: uma única fonte de dados por atividade (referência por ID)
    steps = [
        dict(order=1, title="Descobrir", objective="Perceber o problema real por trás do tema.", mechanic="investigacao_enem",
             instructions="Leia a situação e responda à pergunta inicial.", activity_id=None,
             data={"source": "discover"}, expected_answer=None,
             feedback_correct="Boa! Guarde essa ideia: ela volta na missão.",
             feedback_incorrect="Tudo bem errar aqui: a missão vai mostrar o caminho.", points=10),
        dict(order=2, title="Compreender e praticar", objective="Fixar os conceitos centrais com recuperação ativa.",
             mechanic="cartas_do_conhecimento", instructions="Vire cada carta e marque como foi.", activity_id=None,
             data={"flashcard_ids": [c["id"] for c in fcs]}, expected_answer=None,
             feedback_correct="Cartas marcadas como “Acertei” vão para revisões mais espaçadas.",
             feedback_incorrect="Cartas marcadas como “Preciso revisar” voltam amanhã.", points=10),
    ]
    for i, g in enumerate(games):
        steps.append(dict(order=3 + i, title=g["title"], objective=g["objective"], mechanic=g["mechanic"],
                          instructions=g["instructions"], activity_id=g["id"], data={"activity_ref": g["id"]},
                          expected_answer=g.get("expected_answer"), feedback_correct=g["feedback_correct"],
                          feedback_incorrect=g["feedback_incorrect"], points=g["points"]))
    steps.append(dict(order=len(steps) + 1, title="Aplicar e evoluir", objective="Usar o conceito numa situação nova e refletir.",
                      mechanic=spec.get("apply_mechanic", "investigacao_enem"), instructions="Resolva o desafio e leia a reflexão.",
                      activity_id=apid, data={"activity_ref": apid}, expected_answer=str(ap["expected_answer"].get("display")),
                      feedback_correct="Missão concluída! Você aplicou o conceito numa situação nova.",
                      feedback_incorrect=rv["on_application_error"], points=30))
    need(4 <= len(steps) <= 7, f"{mid}: 4 a 7 etapas")
    need(len({s["mechanic"] for s in steps}) >= 2, f"{mid}: mínimo de 2 mecânicas")
    dsc = spec["discover"]
    need(dsc["data_type"] in ("real", "hipotetico"), f"{mid}: discover.data_type inválido")
    srcs = ["inep_matriz"] + spec.get("sources", [])
    fact_ok = bool(spec.get("sources"))
    mission = {
        "id": mid, "type": "mission", "number": n, "title": spec["title"], "discipline": disc, "enem_area": area,
        "theme": spec["theme"], "subtheme": spec["subtheme"], "competency": spec["competency"], "skill": spec["skill"],
        "skill_code_status": "Código oficial não atribuído: mapeamento à Matriz do INEP pendente (ver metadata/curriculum-map.json).",
        "difficulty": spec["difficulty"], "estimated_time_minutes": spec["time"], "prerequisites": spec.get("prereq", []),
        "learning_objective": spec["objective"], "context": spec["context"], "real_world_connection": spec["real_world"],
        "location": spec.get("location"), "location_connection": spec.get("location_connection"),
        "is_interdisciplinary": bool(spec.get("related")), "related_disciplines": spec.get("related", []),
        "pedagogical_flow": ["descobrir", "compreender", "praticar", "aplicar", "evoluir"],
        "discover": {"hook_question": dsc["hook"], "situation": dsc["situation"], "verified_fact": dsc["fact"],
                     "verified_fact_sources": spec.get("sources", []), "data_type": dsc["data_type"],
                     "image": {"required": False, "url": None, "alt": None, "license": None, "attribution": None}},
        "understand": {"key_concepts": spec["understand"]["concepts"], "explanation": spec["understand"]["explanation"],
                       "example": spec["understand"]["example"], "common_misconception": spec["understand"]["misconception"]},
        "steps": steps,
        "completion_criteria": ["Responder à pergunta de descoberta.", "Revisar as 5 cartas.",
                                "Concluir os 2 minijogos.", "Resolver o desafio de aplicação."],
        "final_reflection": spec["reflection"],
        "reward": {"xp": XP[spec["difficulty"]], "badge": spec.get("badge"), "unlock": spec.get("unlock"),
                   "note": "XP sugerido; deve ser concedido pelo sistema existente (award) uma única vez."},
        "assessment": {"question_id": apid, "rubric": ap["criteria"], "minimum_score": 70},
        "sources": [src(k) for k in srcs],
        "copyright": {"classification": "ORIGINAL",
                      "notes": "Textos, questões e dados hipotéticos redigidos para a SApólis com apoio de IA. Nenhum trecho copiado de fontes. Revisão de originalidade e de direitos por pessoa ainda pendente; não publicar antes dela."},
        "review": {"verificacao_factual": "pendente", "verificacao_matematica": "verificado" if calc else "nao_aplicavel",
                   "revisao_pedagogica": "pendente", "revisao_autoral": "pendente", "status_publicacao": "rascunho",
                   "notes": ("Fato(s) conferido(s) em fonte secundária aberta em " + DATE + "; confirmar em fonte institucional.") if fact_ok
                   else "Sem fato institucional verificado nesta versão; a situação usa somente dados hipotéticos."},
        "version": VERSION,
        "flashcards": [c["id"] for c in fcs], "mini_games": [g["id"] for g in games],
        "application_challenge": {"id": apid, "source": "assessment/application-challenges.json"},
        "review_plan": {"id": review_plan["id"], "source": "assessment/review-plans.json"},
        "learning_progression": spec["progression"],
    }
    return mission, fcs, games, ap, review_plan
