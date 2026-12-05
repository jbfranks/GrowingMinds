import json
import os
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Circle

# Farmhouse muted palette for print-friendly worksheets
SAGE = colors.HexColor("#5A7056")
SAGE_LIGHT = colors.HexColor("#E8EFE3")
FOREST = colors.HexColor("#2B3D2C")
MUTED = colors.HexColor("#475C48")
TAN = colors.HexColor("#D4C0A1")
CREAM_BOX = colors.HexColor("#FAF6EE")
DUSTY_BLUE = colors.HexColor("#6F8FA3")
BLUE_LIGHT = colors.HexColor("#EAF1F5")
GOLD = colors.HexColor("#D8B158")
GOLD_LIGHT = colors.HexColor("#FBF4DF")

ROOT = Path("/Users/jason/Documents/Projects/AlexisKilpatrick")
DATA_PATH = ROOT / "scripts" / "lessons_dump.json"
PUBLIC_DIR = ROOT / "public"


def make_styles():
    base = getSampleStyleSheet()
    return {
        "brand": ParagraphStyle(
            "Brand",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=9,
            textColor=SAGE,
            leading=12,
        ),
        "title": ParagraphStyle(
            "Title",
            parent=base["Heading1"],
            fontName="Times-Bold",
            fontSize=19,
            textColor=FOREST,
            leading=23,
            spaceAfter=4,
        ),
        "subtitle": ParagraphStyle(
            "Subtitle",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=10,
            textColor=MUTED,
            leading=14,
        ),
        "directions": ParagraphStyle(
            "Directions",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10.5,
            textColor=FOREST,
            leading=15,
        ),
        "body": ParagraphStyle(
            "Body",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=10,
            textColor=FOREST,
            leading=14,
        ),
        "small": ParagraphStyle(
            "Small",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=8.5,
            textColor=MUTED,
            leading=12,
        ),
        "cell_head": ParagraphStyle(
            "CellHead",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10,
            textColor=FOREST,
            leading=13,
        ),
    }


def draw_header_footer(canvas, doc, grade_label, lesson_title, is_exit=False):
    canvas.saveState()
    w, h = letter
    # Subtle top sage bar
    canvas.setFillColor(DUSTY_BLUE if is_exit else SAGE)
    canvas.rect(0.55 * inch, h - 0.45 * inch, w - 1.1 * inch, 4, fill=1, stroke=0)

    # Footer
    canvas.setStrokeColor(TAN)
    canvas.setLineWidth(0.75)
    canvas.line(0.55 * inch, 0.52 * inch, w - 0.55 * inch, 0.52 * inch)
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(
        0.55 * inch,
        0.36 * inch,
        f"Growing Minds  •  Growing Knowledge Through Agriculture  •  {grade_label}: {lesson_title}",
    )
    canvas.drawRightString(w - 0.55 * inch, 0.36 * inch, "Free for Classroom Use")
    canvas.restoreState()


def student_name_bar():
    t = Table(
        [["Name: ____________________________________", "Date: __________________"]],
        colWidths=[4.7 * inch, 2.7 * inch],
    )
    t.setStyle(
        TableStyle(
            [
                ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 10),
                ("TEXTCOLOR", (0, 0), (-1, -1), FOREST),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    return t


def build_layout_body(lesson, styles):
    ws = lesson["worksheet"]
    layout = ws["layout"]
    story = []
    prompts = ws.get("prompts", [])
    word_bank = ws.get("wordBank", [])
    cols = ws.get("columns", [])
    rows = ws.get("rows", [])

    if word_bank:
        bank_text = "   •   ".join(word_bank)
        wb_table = Table(
            [[Paragraph(f"<b>Word Bank:</b>  {bank_text}", styles["body"])]],
            colWidths=[7.4 * inch],
        )
        wb_table.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), GOLD_LIGHT),
                    ("BOX", (0, 0), (-1, -1), 1, GOLD),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                    ("TOPPADDING", (0, 0), (-1, -1), 7),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                ]
            )
        )
        story.append(wb_table)
        story.append(Spacer(1, 10))

    if layout == "sorting-two-column":
        c1 = cols[0] if len(cols) > 0 else "Category A"
        c2 = cols[1] if len(cols) > 1 else "Category B"
        t = Table(
            [
                [Paragraph(c1, styles["cell_head"]), Paragraph(c2, styles["cell_head"])],
                ["\n\n\n\n\n\n\n\n\n\n", "\n\n\n\n\n\n\n\n\n\n"],
            ],
            colWidths=[3.7 * inch, 3.7 * inch],
        )
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), SAGE_LIGHT),
                    ("GRID", (0, 0), (-1, -1), 1, TAN),
                    ("ALIGN", (0, 0), (-1, 0), "CENTER"),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("TOPPADDING", (0, 0), (-1, -1), 8),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
                ]
            )
        )
        story.append(t)

    elif layout == "matching-columns":
        c1 = cols[0] if len(cols) > 0 else "Column A"
        c2 = cols[1] if len(cols) > 1 else "Column B"
        left_items = []
        right_items = []
        for idx, r in enumerate(rows):
            parts = [p.strip() for p in r.split("->")]
            if len(parts) == 2:
                left_items.append(parts[0])
                right_items.append(parts[1])
            else:
                left_items.append(r)
                right_items.append(f"Match {idx + 1}")
        # Reorder right column cleanly so students actually draw matching lines
        rotated = right_items[1:] + right_items[:1] if len(right_items) > 1 else right_items
        table_rows = [[Paragraph(c1, styles["cell_head"]), Paragraph("Draw a Line to Match", styles["cell_head"]), Paragraph(c2, styles["cell_head"])]]
        for l_item, r_item in zip(left_items, rotated):
            table_rows.append([
                Paragraph(f"<b>{l_item}</b>   (  )", styles["body"]),
                "",
                Paragraph(f"(  )   <b>{r_item}</b>", styles["body"]),
            ])
        t = Table(table_rows, colWidths=[2.6 * inch, 2.2 * inch, 2.6 * inch], rowHeights=[0.42 * inch] + [0.62 * inch] * len(left_items))
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), SAGE_LIGHT),
                    ("BOX", (0, 0), (-1, -1), 1, TAN),
                    ("LINEBELOW", (0, 0), (-1, 0), 1, TAN),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("ALIGN", (1, 0), (1, -1), "CENTER"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 12),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ]
            )
        )
        story.append(t)

    elif layout == "observation-journal":
        cells = []
        row_pair = []
        for p in (prompts[:4] or ["Observation 1", "Observation 2", "Observation 3", "Observation 4"]):
            cell = Paragraph(
                f"<b>{p}</b><br/><br/><br/><br/><br/><br/>Notes: ______________________________",
                styles["body"],
            )
            row_pair.append(cell)
            if len(row_pair) == 2:
                cells.append(row_pair)
                row_pair = []
        if row_pair:
            row_pair.append("")
            cells.append(row_pair)
        t = Table(cells, colWidths=[3.7 * inch, 3.7 * inch], rowHeights=[2.25 * inch] * len(cells))
        t.setStyle(
            TableStyle(
                [
                    ("GRID", (0, 0), (-1, -1), 1, TAN),
                    ("BACKGROUND", (0, 0), (-1, -1), CREAM_BOX),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("TOPPADDING", (0, 0), (-1, -1), 8),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                ]
            )
        )
        story.append(t)

    elif layout == "sequencing-four-step":
        steps = prompts[:4] or ["Step 1", "Step 2", "Step 3", "Step 4"]
        grid_rows = []
        for idx in range(0, len(steps), 2):
            pair = []
            for j in range(2):
                if idx + j < len(steps):
                    pair.append(
                        Paragraph(
                            f"<b>Box {idx + j + 1} — Order #: [   ]</b><br/>{steps[idx + j]}<br/><br/><br/><br/>",
                            styles["body"],
                        )
                    )
                else:
                    pair.append("")
            grid_rows.append(pair)
        t = Table(grid_rows, colWidths=[3.7 * inch, 3.7 * inch], rowHeights=[2.0 * inch] * len(grid_rows))
        t.setStyle(
            TableStyle(
                [
                    ("GRID", (0, 0), (-1, -1), 1, SAGE),
                    ("BACKGROUND", (0, 0), (-1, -1), CREAM_BOX),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("TOPPADDING", (0, 0), (-1, -1), 9),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                ]
            )
        )
        story.append(t)

    elif layout == "five-senses-web":
        senses = prompts[:5]
        table_rows = [[Paragraph(f"<b>{s}</b><br/><br/><br/>Describing word: ____________________", styles["body"])] for s in senses]
        t = Table(table_rows, colWidths=[7.4 * inch], rowHeights=[1.05 * inch] * len(table_rows))
        t.setStyle(
            TableStyle(
                [
                    ("GRID", (0, 0), (-1, -1), 1, TAN),
                    ("BACKGROUND", (0, 0), (-1, -1), CREAM_BOX),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("TOPPADDING", (0, 0), (-1, -1), 6),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                ]
            )
        )
        story.append(t)

    elif layout in ("comparison-table", "soil-lab-table"):
        headers = cols or ["Sample", "Observation 1", "Observation 2", "Notes"]
        n_cols = len(headers)
        col_w = [7.4 * inch / n_cols] * n_cols
        table_data = [[Paragraph(h, styles["cell_head"]) for h in headers]]
        for r in (rows or ["Sample 1", "Sample 2", "Sample 3"]):
            row_cells = [Paragraph(f"<b>{r}</b>", styles["body"])] + [""] * (n_cols - 1)
            table_data.append(row_cells)
        t = Table(table_data, colWidths=col_w, rowHeights=[0.45 * inch] + [0.95 * inch] * len(rows))
        t.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), SAGE_LIGHT),
                    ("GRID", (0, 0), (-1, -1), 1, TAN),
                    ("VALIGN", (0, 0), (-1, 0), "MIDDLE"),
                    ("VALIGN", (0, 1), (-1, -1), "TOP"),
                    ("TOPPADDING", (0, 0), (-1, -1), 7),
                    ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ]
            )
        )
        story.append(t)

    elif layout == "anatomy-diagram":
        d = Drawing(7.4 * inch, 2.75 * inch)
        d.add(Rect(0, 0, 7.4 * inch, 2.75 * inch, fillColor=CREAM_BOX, strokeColor=TAN, strokeWidth=1))
        d.add(String(14, 2.48 * inch, "Draw & Label Your Scientific Diagram Below:", fontName="Helvetica-Bold", fontSize=10, fillColor=FOREST))
        d.add(Circle(3.7 * inch, 1.25 * inch, 0.72 * inch, fillColor=colors.white, strokeColor=SAGE, strokeWidth=1.4))
        for y in [1.95 * inch, 1.45 * inch, 0.95 * inch, 0.45 * inch]:
            d.add(Line(0.4 * inch, y, 2.3 * inch, y, strokeColor=TAN, strokeWidth=1))
            d.add(Line(5.1 * inch, y, 7.0 * inch, y, strokeColor=TAN, strokeWidth=1))
        story.append(d)

    elif layout == "food-web-map":
        d = Drawing(7.4 * inch, 3.2 * inch)
        d.add(Rect(0, 0, 7.4 * inch, 3.2 * inch, fillColor=CREAM_BOX, strokeColor=TAN, strokeWidth=1))
        d.add(String(14, 2.95 * inch, "Farm Ecosystem Food Web Map (Draw arrows from Energy Source -> Consumer/Decomposer):", fontName="Helvetica-Bold", fontSize=9.5, fillColor=FOREST))
        positions = [
            (3.7 * inch, 2.45 * inch, "Sun"),
            (1.6 * inch, 1.65 * inch, "Producer"),
            (5.8 * inch, 1.65 * inch, "Producer"),
            (2.2 * inch, 0.85 * inch, "Consumer"),
            (5.2 * inch, 0.85 * inch, "Consumer"),
            (3.7 * inch, 0.38 * inch, "Decomposer"),
        ]
        for cx, cy, lbl in positions:
            d.add(Rect(cx - 0.75 * inch, cy - 0.22 * inch, 1.5 * inch, 0.42 * inch, rx=6, ry=6, fillColor=colors.white, strokeColor=SAGE, strokeWidth=1.2))
            d.add(String(cx - 0.35 * inch, cy - 0.05 * inch, lbl, fontName="Helvetica-Bold", fontSize=9, fillColor=FOREST))
        story.append(d)

    elif layout in ("engineering-blueprint", "farm-planning-grid"):
        d = Drawing(7.4 * inch, 3.3 * inch)
        d.add(Rect(0, 0, 7.4 * inch, 3.3 * inch, fillColor=colors.white, strokeColor=SAGE, strokeWidth=1.3))
        # Subtle grid lines for blueprint / farm map
        step = 0.37 * inch
        x = step
        while x < 7.4 * inch:
            d.add(Line(x, 0, x, 3.3 * inch, strokeColor=SAGE_LIGHT, strokeWidth=0.6))
            x += step
        y = step
        while y < 3.3 * inch:
            d.add(Line(0, y, 7.4 * inch, y, strokeColor=SAGE_LIGHT, strokeWidth=0.6))
            y += step
        d.add(String(12, 3.05 * inch, "Blueprint & Design Grid (Label all key parts and arrows):", fontName="Helvetica-Bold", fontSize=9.5, fillColor=SAGE))
        story.append(d)

    # Bottom reflection prompts (skip if already used as primary boxes in journal/5-senses/sequencing)
    extra_prompts = (
        prompts
        if layout not in ("observation-journal", "five-senses-web", "sequencing-four-step")
        else []
    )
    if extra_prompts:
        story.append(Spacer(1, 12))
        for p in extra_prompts:
            story.append(Paragraph(f"<b>• {p}</b>", styles["body"]))
            story.append(Spacer(1, 14))
            story.append(HRFlowable(width="100%", thickness=0.7, color=TAN))
            story.append(Spacer(1, 8))

    return story


def generate_worksheet_pdf(lesson, styles):
    out_path = PUBLIC_DIR / lesson["worksheet"]["pdfPath"].lstrip("/")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=letter,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.6 * inch,
        bottomMargin=0.65 * inch,
    )
    story = [
        Paragraph(
            f"GROWING MINDS  •  {lesson['gradeLabel'].upper()}  •  LESSON {lesson['lessonNumber']}",
            styles["brand"],
        ),
        Paragraph(lesson["worksheet"]["title"], styles["title"]),
        Paragraph(f"Lesson: {lesson['title']}  ({lesson['subjectArea']})", styles["subtitle"]),
        Spacer(1, 8),
        student_name_bar(),
        Spacer(1, 8),
        Table(
            [[Paragraph(f"Directions: {lesson['worksheet']['studentDirections']}", styles["directions"])]],
            colWidths=[7.4 * inch],
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), SAGE_LIGHT),
                    ("BOX", (0, 0), (-1, -1), 1, SAGE),
                    ("LEFTPADDING", (0, 0), (-1, -1), 10),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 10),
                    ("TOPPADDING", (0, 0), (-1, -1), 7),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                ]
            ),
        ),
        Spacer(1, 12),
    ]
    story.extend(build_layout_body(lesson, styles))

    doc.build(
        story,
        onFirstPage=lambda c, d: draw_header_footer(
            c, d, lesson["gradeLabel"], lesson["title"], is_exit=False
        ),
        onLaterPages=lambda c, d: draw_header_footer(
            c, d, lesson["gradeLabel"], lesson["title"], is_exit=False
        ),
    )


def build_single_ticket(lesson, ticket_num, styles):
    qs = lesson["assessment"]["questions"]
    rows = [
        [Paragraph(f"<b>EXIT TICKET #{ticket_num}</b>  •  {lesson['gradeLabel']} — {lesson['title']}", styles["cell_head"])],
        [Paragraph("Name: ____________________________________    Date: ______________", styles["body"])],
    ]
    for i, q in enumerate(qs, start=1):
        rows.append([Paragraph(f"<b>{i}. {q}</b><br/><br/><br/>________________________________________________________________________", styles["body"])])

    t = Table(rows, colWidths=[7.4 * inch])
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), BLUE_LIGHT),
                ("BOX", (0, 0), (-1, -1), 1.2, DUSTY_BLUE),
                ("LINEBELOW", (0, 0), (-1, 0), 1, DUSTY_BLUE),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    return t


def generate_exit_ticket_pdf(lesson, styles):
    out_path = PUBLIC_DIR / lesson["assessment"]["exitTicketPdfPath"].lstrip("/")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=letter,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.6 * inch,
        bottomMargin=0.65 * inch,
    )
    story = [
        Paragraph(
            f"GROWING MINDS  •  PRINTABLE ASSESSMENT SLIPS (2 PER PAGE)",
            styles["brand"],
        ),
        Paragraph(f"Exit Ticket: {lesson['title']}", styles["title"]),
        Paragraph(lesson["assessment"]["prompt"], styles["subtitle"]),
        Spacer(1, 14),
        build_single_ticket(lesson, 1, styles),
        Spacer(1, 18),
        Paragraph(
            "- - - - - - - - - - - - - - - - - - - - - -  Cut Along Dotted Line  - - - - - - - - - - - - - - - - - - - - - -",
            styles["small"],
        ),
        Spacer(1, 18),
        build_single_ticket(lesson, 2, styles),
    ]
    doc.build(
        story,
        onFirstPage=lambda c, d: draw_header_footer(
            c, d, lesson["gradeLabel"], lesson["title"], is_exit=True
        ),
        onLaterPages=lambda c, d: draw_header_footer(
            c, d, lesson["gradeLabel"], lesson["title"], is_exit=True
        ),
    )


def main():
    lessons = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    styles = make_styles()
    count = 0
    for lesson in lessons:
        generate_worksheet_pdf(lesson, styles)
        generate_exit_ticket_pdf(lesson, styles)
        count += 2
    print(f"Successfully generated {count} PDFs for {len(lessons)} lessons.")


if __name__ == "__main__":
    main()
