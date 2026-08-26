import os
import shutil
import pptx
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from PIL import Image

# ==============================================================================
# DIRECTORY & ASSET SETUP
# ==============================================================================
BASE_DIR = r"f:\ISB Eventora"
DOC_DIR = os.path.join(BASE_DIR, "ISB Eventora Documentation")
OUTPUT_DIR = os.path.join(BASE_DIR, "ISB Eventora PPT Documentation")
ASSETS_DIR = os.path.join(OUTPUT_DIR, "assets")
PPTX_PATH = os.path.join(OUTPUT_DIR, "ISB Eventora Minor Project Presentation.pptx")

os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(ASSETS_DIR, exist_ok=True)

# Copy diagrams and screenshots to presentation assets folder
src_diagrams = os.path.join(DOC_DIR, "Diagrams")
src_screenshots = os.path.join(DOC_DIR, "Screenshots")

if os.path.exists(src_diagrams):
    for f in os.listdir(src_diagrams):
        shutil.copy2(os.path.join(src_diagrams, f), os.path.join(ASSETS_DIR, f))

if os.path.exists(src_screenshots):
    for f in os.listdir(src_screenshots):
        shutil.copy2(os.path.join(src_screenshots, f), os.path.join(ASSETS_DIR, f))

# ==============================================================================
# COLOR PALETTE & DESIGN SYSTEM
# ==============================================================================
COLOR_NAVY_DARK    = RGBColor(11, 19, 43)     # #0B132B (Deep Midnight Navy)
COLOR_NAVY_CARD    = RGBColor(15, 30, 54)     # #0F1E36 (Dark Card Surface)
COLOR_NAVY_LIGHT   = RGBColor(28, 42, 74)     # #1C2A4A (Secondary Navy)
COLOR_NAVY_ACCENT  = RGBColor(37, 99, 235)    # #2563EB (Royal Blue Accent)

COLOR_GOLD_PRIMARY = RGBColor(212, 175, 55)   # #D4AF37 (Signature Eventora Gold)
COLOR_GOLD_LIGHT   = RGBColor(235, 203, 115)  # #EBCB73 (Warm Soft Gold)
COLOR_GOLD_DARK    = RGBColor(184, 134, 11)   # #B8860B (Deep Antique Gold)
COLOR_GOLD_MUTED   = RGBColor(245, 238, 215)  # #F5EED7 (Light Gold Tint)

# Light Theme Colors
COLOR_BG_LIGHT     = RGBColor(248, 250, 253)  # #F8FAFD (Slide canvas)
COLOR_CARD_WHITE   = RGBColor(255, 255, 255)  # #FFFFFF (Pure White Card)
COLOR_BORDER_LIGHT = RGBColor(226, 232, 240)  # #E2E8F0 (Subtle Slate Border)
COLOR_BORDER_GOLD  = RGBColor(212, 175, 55)   # #D4AF37 (Gold Border)

# Text Colors
COLOR_TEXT_DARK    = RGBColor(15, 23, 42)     # #0F172A (Primary Heading Slate)
COLOR_TEXT_BODY    = RGBColor(51, 65, 85)     # #334155 (Charcoal Body Text)
COLOR_TEXT_MUTED   = RGBColor(100, 116, 139)  # #64748B (Muted Description Text)
COLOR_TEXT_WHITE   = RGBColor(255, 255, 255)  # #FFFFFF (Light Mode Text)
COLOR_TEXT_GOLD    = RGBColor(212, 175, 55)   # #D4AF37 (Gold Heading/Accent)

# Status Colors
COLOR_STATUS_GREEN = RGBColor(16, 185, 129)   # #10B981 (Confirmed / Active)
COLOR_STATUS_AMBER = RGBColor(245, 158, 11)   # #F59E0B (Pending / Warning)
COLOR_TAG_BG       = RGBColor(238, 242, 255)  # #EEF2FF (Tag background)

FONT_HEADING = "Calibri"
FONT_BODY = "Calibri"

# ==============================================================================
# PRESENTATION INITIALIZATION
# ==============================================================================
prs = pptx.Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank_slide_layout = prs.slide_layouts[6]

# ==============================================================================
# HELPER FUNCTIONS
# ==============================================================================
def add_bg(slide, is_dark=False):
    """Adds background fill to slide"""
    bg_shape = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5)
    )
    bg_shape.fill.solid()
    bg_shape.fill.fore_color.rgb = COLOR_NAVY_DARK if is_dark else COLOR_BG_LIGHT
    bg_shape.line.fill.background()
    return bg_shape

def add_header(slide, category_text, title_text, subtitle_text=None, is_dark=False):
    """Standardized header for content slides"""
    top_bar = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(0.08)
    )
    top_bar.fill.solid()
    top_bar.fill.fore_color.rgb = COLOR_GOLD_PRIMARY
    top_bar.line.fill.background()

    pill = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.26), Inches(3.2), Inches(0.32)
    )
    pill.fill.solid()
    pill.fill.fore_color.rgb = COLOR_NAVY_CARD if is_dark else COLOR_TAG_BG
    pill.line.color.rgb = COLOR_GOLD_PRIMARY
    pill.line.width = Pt(0.75)
    tf_pill = pill.text_frame
    tf_pill.word_wrap = True
    tf_pill.margin_left = tf_pill.margin_right = tf_pill.margin_top = tf_pill.margin_bottom = 0
    p_pill = tf_pill.paragraphs[0]
    p_pill.text = category_text.upper()
    p_pill.font.name = FONT_HEADING
    p_pill.font.size = Pt(9.5)
    p_pill.font.bold = True
    p_pill.font.color.rgb = COLOR_GOLD_LIGHT if is_dark else COLOR_NAVY_DARK
    p_pill.alignment = PP_ALIGN.CENTER

    tb = slide.shapes.add_textbox(Inches(0.8), Inches(0.60), Inches(11.733), Inches(0.85))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0

    p_title = tf.paragraphs[0]
    p_title.text = title_text
    p_title.font.name = FONT_HEADING
    p_title.font.size = Pt(22)
    p_title.font.bold = True
    p_title.font.color.rgb = COLOR_TEXT_WHITE if is_dark else COLOR_NAVY_DARK

    if subtitle_text:
        p_sub = tf.add_paragraph()
        p_sub.text = subtitle_text
        p_sub.font.name = FONT_BODY
        p_sub.font.size = Pt(11)
        p_sub.font.color.rgb = COLOR_GOLD_LIGHT if is_dark else COLOR_TEXT_MUTED
        p_sub.space_before = Pt(2)

    underline = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.46), Inches(1.5), Inches(0.035)
    )
    underline.fill.solid()
    underline.fill.fore_color.rgb = COLOR_GOLD_PRIMARY
    underline.line.fill.background()

def add_footer(slide, slide_num, total_slides=17, is_dark=False):
    """Standardized footer"""
    line = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(7.05), Inches(11.733), Inches(0.015)
    )
    line.fill.solid()
    line.fill.fore_color.rgb = COLOR_NAVY_LIGHT if is_dark else COLOR_BORDER_LIGHT
    line.line.fill.background()

    tb_left = slide.shapes.add_textbox(Inches(0.8), Inches(7.1), Inches(8.0), Inches(0.3))
    tf_left = tb_left.text_frame
    tf_left.margin_left = tf_left.margin_right = tf_left.margin_top = tf_left.margin_bottom = 0
    p_l = tf_left.paragraphs[0]
    p_l.text = "ISB Eventora — BCA Minor Project | Modern Event Management & Dynamic Booking Platform"
    p_l.font.name = FONT_BODY
    p_l.font.size = Pt(8.5)
    p_l.font.color.rgb = COLOR_GOLD_LIGHT if is_dark else COLOR_TEXT_MUTED

    tb_right = slide.shapes.add_textbox(Inches(9.5), Inches(7.1), Inches(3.033), Inches(0.3))
    tf_right = tb_right.text_frame
    tf_right.margin_left = tf_right.margin_right = tf_right.margin_top = tf_right.margin_bottom = 0
    p_r = tf_right.paragraphs[0]
    p_r.text = f"Slide {slide_num} of {total_slides}"
    p_r.font.name = FONT_BODY
    p_r.font.size = Pt(8.5)
    p_r.font.bold = True
    p_r.font.color.rgb = COLOR_GOLD_PRIMARY if is_dark else COLOR_NAVY_DARK
    p_r.alignment = PP_ALIGN.RIGHT

def create_card(slide, left, top, width, height, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75):
    """Creates a card container shape"""
    card = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height
    )
    card.fill.solid()
    card.fill.fore_color.rgb = bg_color
    if border_color:
        card.line.color.rgb = border_color
        card.line.width = Pt(border_width)
    else:
        card.line.fill.background()
    return card

def add_bullet_point(text_frame, bold_prefix, text_content, font_size=11, text_color=COLOR_TEXT_BODY, prefix_color=COLOR_NAVY_DARK, space_before=4):
    """Adds a formatted bold prefix + description bullet point without raw markdown symbols"""
    p = text_frame.add_paragraph() if len(text_frame.paragraphs[0].text) > 0 else text_frame.paragraphs[0]
    p.space_before = Pt(space_before)
    p.space_after = Pt(2)
    
    run_bullet = p.add_run()
    run_bullet.text = "▪  "
    run_bullet.font.name = FONT_BODY
    run_bullet.font.size = Pt(font_size)
    run_bullet.font.bold = True
    run_bullet.font.color.rgb = COLOR_GOLD_PRIMARY
    
    if bold_prefix:
        run_bold = p.add_run()
        run_bold.text = bold_prefix + ": "
        run_bold.font.name = FONT_HEADING
        run_bold.font.size = Pt(font_size)
        run_bold.font.bold = True
        run_bold.font.color.rgb = prefix_color
        
    run_text = p.add_run()
    clean_text = text_content.replace("`", "")
    run_text.text = clean_text
    run_text.font.name = FONT_BODY
    run_text.font.size = Pt(font_size)
    run_text.font.color.rgb = text_color

# ==============================================================================
# SLIDE 1: COVER PAGE
# ==============================================================================
def build_slide_1(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=True)
    
    # Outer Decorative Gold Border
    border_outer = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.4), Inches(0.4), Inches(12.533), Inches(6.7)
    )
    border_outer.fill.background()
    border_outer.line.color.rgb = COLOR_GOLD_PRIMARY
    border_outer.line.width = Pt(1.5)

    # Inner Subtle Border
    border_inner = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(0.48), Inches(0.48), Inches(12.373), Inches(6.54)
    )
    border_inner.fill.background()
    border_inner.line.color.rgb = COLOR_GOLD_DARK
    border_inner.line.width = Pt(0.5)

    # Top Tag Badge
    badge = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(4.166), Inches(0.85), Inches(5.0), Inches(0.42)
    )
    badge.fill.solid()
    badge.fill.fore_color.rgb = COLOR_NAVY_CARD
    badge.line.color.rgb = COLOR_GOLD_PRIMARY
    badge.line.width = Pt(1.0)
    tf_b = badge.text_frame
    p_b = tf_b.paragraphs[0]
    p_b.text = "BCA MINOR PROJECT PRESENTATION"
    p_b.font.name = FONT_HEADING
    p_b.font.size = Pt(11)
    p_b.font.bold = True
    p_b.font.color.rgb = COLOR_GOLD_PRIMARY
    p_b.alignment = PP_ALIGN.CENTER

    # Project Title
    tb_title = slide.shapes.add_textbox(Inches(1.0), Inches(1.45), Inches(11.333), Inches(1.3))
    tf_title = tb_title.text_frame
    tf_title.word_wrap = True
    p_t = tf_title.paragraphs[0]
    p_t.text = "ISB EVENTORA"
    p_t.font.name = FONT_HEADING
    p_t.font.size = Pt(46)
    p_t.font.bold = True
    p_t.font.color.rgb = COLOR_GOLD_PRIMARY
    p_t.alignment = PP_ALIGN.CENTER

    p_sub = tf_title.add_paragraph()
    p_sub.text = "Modern Event Management & Dynamic Booking Web Application"
    p_sub.font.name = FONT_BODY
    p_sub.font.size = Pt(18)
    p_sub.font.bold = True
    p_sub.font.color.rgb = COLOR_TEXT_WHITE
    p_sub.alignment = PP_ALIGN.CENTER
    p_sub.space_before = Pt(4)

    p_desc = tf_title.add_paragraph()
    p_desc.text = "Submitted in partial fulfillment of the requirements for the award of the degree of"
    p_desc.font.name = FONT_BODY
    p_desc.font.size = Pt(11)
    p_desc.font.color.rgb = COLOR_GOLD_LIGHT
    p_desc.alignment = PP_ALIGN.CENTER
    p_desc.space_before = Pt(8)

    p_deg = tf_title.add_paragraph()
    p_deg.text = "BACHELOR OF COMPUTER APPLICATIONS (BCA)"
    p_deg.font.name = FONT_HEADING
    p_deg.font.size = Pt(13)
    p_deg.font.bold = True
    p_deg.font.color.rgb = COLOR_TEXT_WHITE
    p_deg.alignment = PP_ALIGN.CENTER
    p_deg.space_before = Pt(2)

    # Divider Gold Accent Line
    div = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(4.666), Inches(3.95), Inches(4.0), Inches(0.04)
    )
    div.fill.solid()
    div.fill.fore_color.rgb = COLOR_GOLD_PRIMARY
    div.line.fill.background()

    # Left Card: Submitted By
    card_l = create_card(slide, Inches(1.2), Inches(4.25), Inches(5.2), Inches(2.2), bg_color=COLOR_NAVY_CARD, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    tb_l = slide.shapes.add_textbox(Inches(1.4), Inches(4.35), Inches(4.8), Inches(2.0))
    tf_l = tb_l.text_frame
    tf_l.word_wrap = True
    p_lh = tf_l.paragraphs[0]
    p_lh.text = "SUBMITTED BY:"
    p_lh.font.name = FONT_HEADING
    p_lh.font.size = Pt(12)
    p_lh.font.bold = True
    p_lh.font.color.rgb = COLOR_GOLD_PRIMARY
    
    students = [
        ("1. Iva Sangani", "Roll No / Seat No: 268"),
        ("2. Swati Viradiya", "Roll No / Seat No: 343"),
        ("3. Brijesh Undhad", "Roll No / Seat No: 325")
    ]
    for name, roll in students:
        p_st = tf_l.add_paragraph()
        p_st.text = f"•  {name}  ({roll})"
        p_st.font.name = FONT_BODY
        p_st.font.size = Pt(11)
        p_st.font.bold = True
        p_st.font.color.rgb = COLOR_TEXT_WHITE
        p_st.space_before = Pt(4)

    # Right Card: Guidance & Details
    card_r = create_card(slide, Inches(6.933), Inches(4.25), Inches(5.2), Inches(2.2), bg_color=COLOR_NAVY_CARD, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    tb_r = slide.shapes.add_textbox(Inches(7.133), Inches(4.35), Inches(4.8), Inches(2.0))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True
    p_rh = tf_r.paragraphs[0]
    p_rh.text = "PROJECT GUIDANCE & DETAILS:"
    p_rh.font.name = FONT_HEADING
    p_rh.font.size = Pt(12)
    p_rh.font.bold = True
    p_rh.font.color.rgb = COLOR_GOLD_PRIMARY

    guide_items = [
        ("Project Guide", "Dr. Pratiksha Patel"),
        ("Program / Course", "Bachelor of Computer Applications (BCA)"),
        ("Academic Year", "2026 – 2027"),
        ("Technology Stack", "MERN Stack (MongoDB, Express, React, Node)")
    ]
    for label, val in guide_items:
        p_g = tf_r.add_paragraph()
        p_g.text = f"•  {label}: {val}"
        p_g.font.name = FONT_BODY
        p_g.font.size = Pt(11)
        p_g.font.color.rgb = COLOR_TEXT_WHITE
        p_g.space_before = Pt(3)

# ==============================================================================
# SLIDE 2: MINOR PROJECT COMPLETION CERTIFICATE
# ==============================================================================
def build_slide_2(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Academic Certification", "Minor Project Completion Certificate", "Official Institutional Verification & Guide Endorsement")
    add_footer(slide, 2)

    cert_card = create_card(slide, Inches(1.0), Inches(1.65), Inches(11.333), Inches(5.15), bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.5)
    
    inner_cert = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.15), Inches(1.8), Inches(11.033), Inches(4.85)
    )
    inner_cert.fill.background()
    inner_cert.line.color.rgb = COLOR_GOLD_LIGHT
    inner_cert.line.width = Pt(0.75)

    tb_c = slide.shapes.add_textbox(Inches(1.4), Inches(1.95), Inches(10.533), Inches(3.0))
    tf_c = tb_c.text_frame
    tf_c.word_wrap = True
    
    p_ch = tf_c.paragraphs[0]
    p_ch.text = "CERTIFICATE OF COMPLETION"
    p_ch.font.name = FONT_HEADING
    p_ch.font.size = Pt(18)
    p_ch.font.bold = True
    p_ch.font.color.rgb = COLOR_NAVY_DARK
    p_ch.alignment = PP_ALIGN.CENTER

    p_dept = tf_c.add_paragraph()
    p_dept.text = "DEPARTMENT OF COMPUTER SCIENCE & APPLICATIONS"
    p_dept.font.name = FONT_BODY
    p_dept.font.size = Pt(11)
    p_dept.font.bold = True
    p_dept.font.color.rgb = COLOR_GOLD_DARK
    p_dept.alignment = PP_ALIGN.CENTER
    p_dept.space_before = Pt(2)

    p_body = tf_c.add_paragraph()
    p_body.text = (
        "This is to certify that the minor project entitled \"ISB EVENTORA — Modern Event Management & Dynamic Booking Web Application\" "
        "is a bonafide work carried out by Iva Sangani (Enrollment No: 268), Swati Viradiya (Enrollment No: 343), and "
        "Brijesh Undhad (Enrollment No: 325) in partial fulfillment of the requirements for the award of the degree of "
        "BACHELOR OF COMPUTER APPLICATIONS (BCA) for the Academic Year 2026 – 2027.\n\n"
        "The project has been executed under the dedicated supervision and guidance of Dr. Pratiksha Patel, and satisfies the "
        "academic, architectural, engineering, and documentation standards prescribed by the University curriculum."
    )
    p_body.font.name = FONT_BODY
    p_body.font.size = Pt(12)
    p_body.font.color.rgb = COLOR_TEXT_BODY
    p_body.line_spacing = 1.3
    p_body.alignment = PP_ALIGN.JUSTIFY
    p_body.space_before = Pt(14)

    sig_w = Inches(3.0)
    sig_h = Inches(1.1)
    sig_y = Inches(5.35)
    
    sigs = [
        ("Dr. Pratiksha Patel", "Project Guide", Inches(1.6)),
        ("Head of Department", "Department of Computer Science", Inches(5.166)),
        ("External Examiner", "Board of Examiners", Inches(8.733))
    ]
    for name, title, x_pos in sigs:
        s_line = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, x_pos, sig_y, sig_w, Inches(0.02)
        )
        s_line.fill.solid()
        s_line.fill.fore_color.rgb = COLOR_NAVY_DARK
        s_line.line.fill.background()

        tb_sig = slide.shapes.add_textbox(x_pos, sig_y + Inches(0.06), sig_w, sig_h)
        tf_sig = tb_sig.text_frame
        tf_sig.word_wrap = True
        
        p_sn = tf_sig.paragraphs[0]
        p_sn.text = name
        p_sn.font.name = FONT_HEADING
        p_sn.font.size = Pt(11.5)
        p_sn.font.bold = True
        p_sn.font.color.rgb = COLOR_NAVY_DARK
        p_sn.alignment = PP_ALIGN.CENTER
        
        p_st = tf_sig.add_paragraph()
        p_st.text = title
        p_st.font.name = FONT_BODY
        p_st.font.size = Pt(10)
        p_st.font.color.rgb = COLOR_TEXT_MUTED
        p_st.alignment = PP_ALIGN.CENTER

# ==============================================================================
# SLIDE 3: INDEX / TABLE OF CONTENTS
# ==============================================================================
def build_slide_3(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Presentation Overview", "Table of Contents / Index", "Structured Agenda of Project Demonstration & System Architecture")
    add_footer(slide, 3)

    sections = [
        ("01", "Introduction of Project", "Concept, Problem Statement & Implemented Categories"),
        ("02", "Objectives & Advantages", "System Goals, Operational Automation & Value Proposition"),
        ("03", "System Configuration", "MERN Tech Stack, Libraries & Development Environment"),
        ("04", "System Flowchart", "End-to-End Operational Logic & Reservation Workflow"),
        ("05", "Entity-Relationship (E-R) Diagram", "MongoDB Schemas, Cardinality & Document Dictionary"),
        ("06", "Data Flow Diagrams (DFDs)", "Level 0 Context, Level 1 Processes & Level 2 Booking Flow"),
        ("07", "Project Timeline Chart", "9-Phase SDLC Lifecycle, Schedules & Key Deliverables"),
        ("08", "Database Screenshots", "MongoDB Collections (Bookings, Messages, Users)"),
        ("09", "User Interface Screenshots", "Client Portal (Home, Events, Booking) & Admin Portal"),
        ("10", "Limitations & Future Roadmap", "Current Boundaries & Upcoming Enterprise Extensions"),
        ("11", "References & Bibliography", "Official Framework Documentation & Technical Standards")
    ]

    col_w = Inches(5.7)
    card_h = Inches(0.76)
    start_y = Inches(1.62)
    gap_y = Inches(0.86)

    for i, (num, title, desc) in enumerate(sections):
        col = 0 if i < 6 else 1
        row = i if col == 0 else i - 6
        
        x = Inches(0.8) if col == 0 else Inches(6.833)
        y = start_y + row * gap_y
        
        card = create_card(slide, x, y, col_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
        
        pill = slide.shapes.add_shape(
            MSO_SHAPE.ROUNDED_RECTANGLE, x + Inches(0.12), y + Inches(0.14), Inches(0.60), Inches(0.46)
        )
        pill.fill.solid()
        pill.fill.fore_color.rgb = COLOR_NAVY_DARK
        pill.line.color.rgb = COLOR_GOLD_PRIMARY
        pill.line.width = Pt(1)
        tf_p = pill.text_frame
        p_p = tf_p.paragraphs[0]
        p_p.text = num
        p_p.font.name = FONT_HEADING
        p_p.font.size = Pt(12)
        p_p.font.bold = True
        p_p.font.color.rgb = COLOR_GOLD_PRIMARY
        p_p.alignment = PP_ALIGN.CENTER

        tb = slide.shapes.add_textbox(x + Inches(0.82), y + Inches(0.08), col_w - Inches(0.92), card_h - Inches(0.16))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        
        p_t = tf.paragraphs[0]
        p_t.text = title
        p_t.font.name = FONT_HEADING
        p_t.font.size = Pt(11.5)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_NAVY_DARK
        
        p_d = tf.add_paragraph()
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(9.5)
        p_d.font.color.rgb = COLOR_TEXT_MUTED
        p_d.space_before = Pt(1)

# ==============================================================================
# SLIDE 4: INTRODUCTION OF PROJECT
# ==============================================================================
def build_slide_4(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Project Overview", "Introduction of ISB Eventora", "Modern Full-Stack Event Management & Tiered Reservation Ecosystem")
    add_footer(slide, 4)

    top_card = create_card(slide, Inches(0.8), Inches(1.65), Inches(11.733), Inches(1.4), bg_color=COLOR_NAVY_DARK, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    tb_top = slide.shapes.add_textbox(Inches(1.0), Inches(1.75), Inches(11.333), Inches(1.2))
    tf_top = tb_top.text_frame
    tf_top.word_wrap = True
    
    p_th = tf_top.paragraphs[0]
    p_th.text = "What is ISB Eventora?"
    p_th.font.name = FONT_HEADING
    p_th.font.size = Pt(13)
    p_th.font.bold = True
    p_th.font.color.rgb = COLOR_GOLD_PRIMARY
    
    p_tb = tf_top.add_paragraph()
    p_tb.text = (
        "ISB Eventora is a full-stack event management and online booking web application engineered with the MERN stack "
        "(MongoDB, Express.js, React.js, Node.js). It digitizes event discovery, tiered package selection, transparent pricing, "
        "and client reservation workflows while providing event administrators with a real-time management portal."
    )
    p_tb.font.name = FONT_BODY
    p_tb.font.size = Pt(11)
    p_tb.font.color.rgb = COLOR_TEXT_WHITE
    p_tb.space_before = Pt(2)

    categories = [
        ("Wedding Events", "Luxury Mandaps & Stages", "Floral stage decors, ambient LED lighting, DJ setups, guest coordination, and photo booths."),
        ("Birthday Parties", "Grand Thematic Parties", "Custom balloon arches, themed designer cake tables, LED party backdrops, and entertainment."),
        ("Baby Showers", "Pastel & Floral Welcomes", "Artistic pastel floral decor, custom welcome signages, mom-to-be stage, and guest photo zones."),
        ("Engagement Events", "Ring Ceremony Elegance", "Special ring ceremony backdrops, ambient floral lighting, VIP seating, and stage aesthetics."),
        ("Anniversaries", "Milestone Celebrations", "Romantic candlelit setups, custom memory walls, anniversary milestone stages, and fine dining decor."),
        ("Custom Events", "Bespoke Gatherings", "Tailored theme coordination, flexible guest capacities, and specialized venue decoration packages.")
    ]

    card_w = Inches(3.75)
    card_h = Inches(1.7)
    gap_x = Inches(0.24)
    gap_y = Inches(0.2)
    start_y = Inches(3.2)

    for i, (title, sub, desc) in enumerate(categories):
        col = i % 3
        row = i // 3
        x = Inches(0.8) + col * (card_w + gap_x)
        y = start_y + row * (card_h + gap_y)

        c = create_card(slide, x, y, card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
        
        badge = slide.shapes.add_shape(
            MSO_SHAPE.RECTANGLE, x, y, card_w, Inches(0.32)
        )
        badge.fill.solid()
        badge.fill.fore_color.rgb = COLOR_TAG_BG
        badge.line.color.rgb = COLOR_GOLD_PRIMARY
        badge.line.width = Pt(0.5)
        tf_b = badge.text_frame
        p_b = tf_b.paragraphs[0]
        p_b.text = title.upper()
        p_b.font.name = FONT_HEADING
        p_b.font.size = Pt(9.5)
        p_b.font.bold = True
        p_b.font.color.rgb = COLOR_NAVY_DARK
        p_b.alignment = PP_ALIGN.LEFT
        p_b.margin_left = Inches(0.12)

        tb = slide.shapes.add_textbox(x + Inches(0.15), y + Inches(0.38), card_w - Inches(0.3), card_h - Inches(0.45))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        
        p_sub = tf.paragraphs[0]
        p_sub.text = sub
        p_sub.font.name = FONT_HEADING
        p_sub.font.size = Pt(10.5)
        p_sub.font.bold = True
        p_sub.font.color.rgb = COLOR_GOLD_DARK
        
        p_desc = tf.add_paragraph()
        p_desc.text = desc
        p_desc.font.name = FONT_BODY
        p_desc.font.size = Pt(9.5)
        p_desc.font.color.rgb = COLOR_TEXT_BODY
        p_desc.space_before = Pt(2)

# ==============================================================================
# SLIDE 5: OBJECTIVES AND ADVANTAGES
# ==============================================================================
def build_slide_5(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "System Goals & Benefits", "Project Objectives & Advantages", "Strategic Intent and Tangible Architectural Deliverables")
    add_footer(slide, 5)

    col_w = Inches(5.7)
    card_h = Inches(5.15)

    card_l = create_card(slide, Inches(0.8), Inches(1.65), col_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    hdr_l = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.65), col_w, Inches(0.45))
    hdr_l.fill.solid()
    hdr_l.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_l.line.fill.background()
    p_hl = hdr_l.text_frame.paragraphs[0]
    p_hl.text = "CORE PROJECT OBJECTIVES"
    p_hl.font.name = FONT_HEADING
    p_hl.font.size = Pt(11)
    p_hl.font.bold = True
    p_hl.font.color.rgb = COLOR_GOLD_PRIMARY
    p_hl.alignment = PP_ALIGN.LEFT
    hdr_l.text_frame.margin_left = Inches(0.2)

    tb_l = slide.shapes.add_textbox(Inches(1.0), Inches(2.2), col_w - Inches(0.4), card_h - Inches(0.65))
    tf_l = tb_l.text_frame
    tf_l.word_wrap = True

    objectives = [
        ("Intuitive Booking Engine", "Provide an engaging React SPA for seamless category exploration and tiered package selection (Silver, Gold, Premium)."),
        ("Dynamic Parameter Binding", "Implement intelligent URL query parameter passing (?event=...&package=...) to auto-fill booking forms."),
        ("Centralized Data Persistence", "Persist all reservation records, user accounts, and customer inquiries reliably inside MongoDB collections."),
        ("Real-Time Admin Management", "Empower event administrators to review incoming requests and trigger instantaneous status transitions (Pending, Confirmed, Rejected)."),
        ("Robust Input Validation", "Enforce strict client-side regex rules (10-digit mobile, complex passwords) and server-side safety checks.")
    ]
    for bold_p, text_c in objectives:
        add_bullet_point(tf_l, bold_p, text_c, font_size=10.5, space_before=6)

    card_r = create_card(slide, Inches(6.833), Inches(1.65), col_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.833), Inches(1.65), col_w, Inches(0.45))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "KEY SYSTEM ADVANTAGES"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    p_hr.alignment = PP_ALIGN.LEFT
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.033), Inches(2.2), col_w - Inches(0.4), card_h - Inches(0.65))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    advantages = [
        ("Operational Efficiency", "Replaces error-prone manual paper registers and phone consultations with an automated digital booking pipeline."),
        ("Pricing Transparency", "Displays standardized, itemized pricing in Indian Rupees (INR) across 6 categories, eliminating ambiguous quotes."),
        ("Unified Data Management", "Consolidates bookings, customer accounts, and inquiries in a unified NoSQL database with zero data redundancy."),
        ("Responsive Cross-Device UI", "Mobile-first responsive architecture built with Bootstrap 5 and custom CSS tokens for phones, tablets, and desktops."),
        ("Scalable Architecture", "Decoupled REST API architecture ensures independent scalability and readiness for payment gateway integrations.")
    ]
    for bold_p, text_c in advantages:
        add_bullet_point(tf_r, bold_p, text_c, font_size=10.5, space_before=6)

# ==============================================================================
# SLIDE 6: SYSTEM CONFIGURATION
# ==============================================================================
def build_slide_6(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Technical Architecture", "System Configuration & Technology Stack", "Full-Stack Implementation Technologies, Libraries & Environment")
    add_footer(slide, 6)

    card_w = Inches(5.7)
    card_h = Inches(2.45)

    # 1. Frontend
    c1 = create_card(slide, Inches(0.8), Inches(1.65), card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
    h1 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.65), card_w, Inches(0.35))
    h1.fill.solid()
    h1.fill.fore_color.rgb = COLOR_TAG_BG
    h1.line.fill.background()
    p_h1 = h1.text_frame.paragraphs[0]
    p_h1.text = "FRONTEND TECHNOLOGY STACK"
    p_h1.font.name = FONT_HEADING
    p_h1.font.size = Pt(10.5)
    p_h1.font.bold = True
    p_h1.font.color.rgb = COLOR_NAVY_DARK
    h1.text_frame.margin_left = Inches(0.15)

    tb1 = slide.shapes.add_textbox(Inches(0.95), Inches(2.05), card_w - Inches(0.3), card_h - Inches(0.45))
    tf1 = tb1.text_frame
    tf1.word_wrap = True
    add_bullet_point(tf1, "React.js (v19.2)", "Component-driven Single Page Application with dynamic state hooks.", font_size=10, space_before=2)
    add_bullet_point(tf1, "React Router DOM (v7.18)", "Client-side routing & dynamic routes (/event/:eventName).", font_size=10, space_before=3)
    add_bullet_point(tf1, "Bootstrap (v5.3) & CSS3", "Responsive grid layout, modern cards, and custom gold/navy tokens.", font_size=10, space_before=3)
    add_bullet_point(tf1, "JavaScript (ES6+)", "Fetch API for asynchronous RESTful API communication.", font_size=10, space_before=3)

    # 2. Backend
    c2 = create_card(slide, Inches(6.833), Inches(1.65), card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
    h2 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.833), Inches(1.65), card_w, Inches(0.35))
    h2.fill.solid()
    h2.fill.fore_color.rgb = COLOR_TAG_BG
    h2.line.fill.background()
    p_h2 = h2.text_frame.paragraphs[0]
    p_h2.text = "BACKEND TECHNOLOGY STACK"
    p_h2.font.name = FONT_HEADING
    p_h2.font.size = Pt(10.5)
    p_h2.font.bold = True
    p_h2.font.color.rgb = COLOR_NAVY_DARK
    h2.text_frame.margin_left = Inches(0.15)

    tb2 = slide.shapes.add_textbox(Inches(6.983), Inches(2.05), card_w - Inches(0.3), card_h - Inches(0.45))
    tf2 = tb2.text_frame
    tf2.word_wrap = True
    add_bullet_point(tf2, "Node.js Runtime", "High-throughput asynchronous non-blocking JavaScript execution engine.", font_size=10, space_before=2)
    add_bullet_point(tf2, "Express.js (v5.2)", "RESTful API routing for bookings, messages, and users.", font_size=10, space_before=3)
    add_bullet_point(tf2, "CORS Middleware (v2.8)", "Secures cross-origin requests between React client and API server.", font_size=10, space_before=3)
    add_bullet_point(tf2, "Dotenv (v17.4)", "Secure environment variable management for database credentials.", font_size=10, space_before=3)

    # 3. Database
    c3 = create_card(slide, Inches(0.8), Inches(4.35), card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
    h3 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(4.35), card_w, Inches(0.35))
    h3.fill.solid()
    h3.fill.fore_color.rgb = COLOR_TAG_BG
    h3.line.fill.background()
    p_h3 = h3.text_frame.paragraphs[0]
    p_h3.text = "DATABASE ARCHITECTURE & ODM"
    p_h3.font.name = FONT_HEADING
    p_h3.font.size = Pt(10.5)
    p_h3.font.bold = True
    p_h3.font.color.rgb = COLOR_NAVY_DARK
    h3.text_frame.margin_left = Inches(0.15)

    tb3 = slide.shapes.add_textbox(Inches(0.95), Inches(4.75), card_w - Inches(0.3), card_h - Inches(0.45))
    tf3 = tb3.text_frame
    tf3.word_wrap = True
    add_bullet_point(tf3, "MongoDB Community (v7.0+)", "NoSQL document database storing flexible JSON-like BSON records.", font_size=10, space_before=2)
    add_bullet_point(tf3, "Mongoose ODM (v9.9)", "Schema enforcement, field type validations, and default values.", font_size=10, space_before=3)
    add_bullet_point(tf3, "Aggregation Framework", "Real-time $group pipeline queries for customer statistics.", font_size=10, space_before=3)
    add_bullet_point(tf3, "MongoDB Compass", "Visual interface for database querying, indexing, and management.", font_size=10, space_before=3)

    # 4. Hardware & Dev Tools
    c4 = create_card(slide, Inches(6.833), Inches(4.35), card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
    h4 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.833), Inches(4.35), card_w, Inches(0.35))
    h4.fill.solid()
    h4.fill.fore_color.rgb = COLOR_TAG_BG
    h4.line.fill.background()
    p_h4 = h4.text_frame.paragraphs[0]
    p_h4.text = "HARDWARE & DEVELOPMENT ENVIRONMENT"
    p_h4.font.name = FONT_HEADING
    p_h4.font.size = Pt(10.5)
    p_h4.font.bold = True
    p_h4.font.color.rgb = COLOR_NAVY_DARK
    h4.text_frame.margin_left = Inches(0.15)

    tb4 = slide.shapes.add_textbox(Inches(6.983), Inches(4.75), card_w - Inches(0.3), card_h - Inches(0.45))
    tf4 = tb4.text_frame
    tf4.word_wrap = True
    add_bullet_point(tf4, "Development OS", "Microsoft Windows 10 / 11 (64-bit Architecture).", font_size=10, space_before=2)
    add_bullet_point(tf4, "Hardware Specs", "Intel Core i3/i5 / AMD Ryzen 3/5, 8GB+ RAM, 50GB NVMe SSD.", font_size=10, space_before=3)
    add_bullet_point(tf4, "Code Editor & IDE", "Visual Studio Code with ES7, React, and Prettier extensions.", font_size=10, space_before=3)
    add_bullet_point(tf4, "API Testing & VCS", "Postman / Thunder Client for endpoint validation & Git for versioning.", font_size=10, space_before=3)

# ==============================================================================
# SLIDE 7: SYSTEM FLOWCHART
# ==============================================================================
def build_slide_7(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "System Execution Logic", "System Flowchart", "Sequential Operational Flow of User Booking, Database Commit & Admin Review")
    add_footer(slide, 7)

    img_path = os.path.join(ASSETS_DIR, "System Flowchart.png")
    frame_w = Inches(4.2)
    frame_h = Inches(5.15)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), frame_w, frame_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(1.0), Inches(1.8), Inches(3.8), Inches(4.85))

    right_w = Inches(7.3)
    card_r = create_card(slide, Inches(5.233), Inches(1.65), right_w, frame_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(5.233), Inches(1.65), right_w, Inches(0.4))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "EXECUTION WORKFLOW EXPLANATION"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(5.433), Inches(2.15), right_w - Inches(0.4), frame_h - Inches(0.6))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    steps = [
        ("1. Portal Navigation & Discovery", "Client lands on Home / Event Catalog and browses service tiers (Silver, Gold, Premium)."),
        ("2. Dynamic Parameter Transfer", "Selecting a package injects ?event=...&package=... into the URL, auto-loading prices into BookingForm."),
        ("3. Client-Side Input Validation", "React validates customer name, email, 10-digit mobile number, date, guest count (>0), and venue."),
        ("4. Asynchronous REST Submission", "Client dispatches JSON payload via HTTP POST to /api/bookings endpoint."),
        ("5. Schema Validation & DB Persistence", "Mongoose checks schema constraints and commits record to MongoDB bookings collection with default status 'Pending'."),
        ("6. Admin Review & Status Mutation", "Admin logs into /admin/dashboard, inspects booking modal, and updates status to 'Confirmed' or 'Rejected'.")
    ]
    for bold_p, text_c in steps:
        add_bullet_point(tf_r, bold_p, text_c, font_size=10.5, space_before=5)

# ==============================================================================
# SLIDE 8: E-R DIAGRAM
# ==============================================================================
def build_slide_8(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Database Modeling", "Entity-Relationship (E-R) Diagram", "Conceptual Schema Associations, Attributes & Cardinality Rules")
    add_footer(slide, 8)

    img_path = os.path.join(ASSETS_DIR, "ER Diagram.png")
    left_w = Inches(6.0)
    card_h = Inches(5.15)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), left_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(0.95), Inches(1.85), Inches(5.7), Inches(4.75))

    right_w = Inches(5.5)
    c_r = create_card(slide, Inches(7.033), Inches(1.65), right_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.033), Inches(1.65), right_w, Inches(0.4))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "LOGICAL ENTITIES & ATTRIBUTES"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.2), Inches(2.15), right_w - Inches(0.35), card_h - Inches(0.6))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    add_bullet_point(tf_r, "1. User Entity (users)", "Stores client credentials. Attributes: _id (PK), name, email (Unique Index), phone (10 digits), password, createdAt, updatedAt.", font_size=10.5, space_before=3)
    add_bullet_point(tf_r, "2. Booking Entity (bookings)", "Core transaction document. Attributes: _id (PK), name, email, phone, eventType, package, price (INR), eventDate, guests, venue, message, status ('Pending' / 'Confirmed' / 'Rejected'), timestamps.", font_size=10.5, space_before=6)
    add_bullet_point(tf_r, "3. Message Entity (messages)", "Customer inquiry document. Attributes: _id (PK), name, email, subject, message, status ('New' / 'Read'), timestamps.", font_size=10.5, space_before=6)
    add_bullet_point(tf_r, "Cardinality & Relationships", "1:N Cardinality: One registered User / Customer can submit multiple Bookings and multiple Inquiry Messages over time.", font_size=10.5, space_before=6)

# ==============================================================================
# SLIDE 9: DFD LEVEL 0 – CONTEXT DIAGRAM
# ==============================================================================
def build_slide_9(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Data Flow Architecture", "DFD Level 0 – Context Diagram", "High-Level System Boundary, External Entities & Primary Information Channels")
    add_footer(slide, 9)

    img_path = os.path.join(ASSETS_DIR, "DFD Level 0.png")
    left_w = Inches(6.0)
    card_h = Inches(5.15)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), left_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(0.95), Inches(1.9), Inches(5.7), Inches(4.6))

    right_w = Inches(5.5)
    c_r = create_card(slide, Inches(7.033), Inches(1.65), right_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.033), Inches(1.65), right_w, Inches(0.4))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "ENTITY INTERACTIONS & DATA FLOWS"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.2), Inches(2.15), right_w - Inches(0.35), card_h - Inches(0.6))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    add_bullet_point(tf_r, "System Boundary (0.0)", "Represents the centralized ISB Eventora web platform encapsulating all business logic and APIs.", font_size=10.5, space_before=3)
    add_bullet_point(tf_r, "User / Customer Entity", "Inbound Flows: Registration credentials, booking request parameters, contact inquiries.\nOutbound Flows: Catalog data, package pricing, booking feedback confirmations.", font_size=10.5, space_before=6)
    add_bullet_point(tf_r, "Administrator Entity", "Inbound Flows: Admin login authentication, booking status mutations ('Confirmed'/'Rejected'), inquiry status toggles.\nOutbound Flows: Real-time dashboard KPI metrics, customer directory, inquiry ledger.", font_size=10.5, space_before=6)
    add_bullet_point(tf_r, "Database Interaction", "Bi-directional data exchange with MongoDB NoSQL storage for document persistence and retrieval.", font_size=10.5, space_before=6)

# ==============================================================================
# SLIDE 10: DFD LEVEL 1 – MAJOR PROCESSES
# ==============================================================================
def build_slide_10(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Data Flow Architecture", "DFD Level 1 – Major Functional Processes", "Decomposition of ISB Eventora into Five Core Operational Subsystems")
    add_footer(slide, 10)

    img_path = os.path.join(ASSETS_DIR, "DFD Level 1.png")
    left_w = Inches(6.0)
    card_h = Inches(5.15)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), left_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(0.95), Inches(1.85), Inches(5.7), Inches(4.75))

    right_w = Inches(5.5)
    c_r = create_card(slide, Inches(7.033), Inches(1.65), right_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.033), Inches(1.65), right_w, Inches(0.4))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "FUNCTIONAL PROCESS DECOMPOSITION"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.2), Inches(2.15), right_w - Inches(0.35), card_h - Inches(0.6))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    add_bullet_point(tf_r, "Process 1.0: User Registration & Auth", "Validates 10-digit mobile, complex password regex, and manages accounts in D3: Users.", font_size=10, space_before=2)
    add_bullet_point(tf_r, "Process 2.0: Event Catalog Browsing", "Serves structured category catalogs (Weddings, Birthdays, etc.) and itemized package inclusions.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "Process 3.0: Booking Management", "Extracts URL parameters, validates reservation payload, and persists booking into D1: Bookings.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "Process 4.0: Customer Inquiries", "Handles contact form submissions and registers inquiry records inside D2: Messages.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "Process 5.0: Admin Management & Analytics", "Fetches dashboard metrics, executes $group aggregations, and handles booking approvals/rejections.", font_size=10, space_before=4)

# ==============================================================================
# SLIDE 11: DFD LEVEL 2 – BOOKING PROCESS
# ==============================================================================
def build_slide_11(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Data Flow Architecture", "DFD Level 2 – Booking Process Decomposition", "Detailed Low-Level Data Flow of Event Reservation Lifecycle")
    add_footer(slide, 11)

    img_path = os.path.join(ASSETS_DIR, "DFD Level 2.png")
    left_w = Inches(6.0)
    card_h = Inches(5.15)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), left_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(0.95), Inches(1.85), Inches(5.7), Inches(4.75))

    right_w = Inches(5.5)
    c_r = create_card(slide, Inches(7.033), Inches(1.65), right_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT, border_width=0.75)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(7.033), Inches(1.65), right_w, Inches(0.4))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "5-STAGE BOOKING SUBSYSTEM FLOW"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.2), Inches(2.15), right_w - Inches(0.35), card_h - Inches(0.6))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    add_bullet_point(tf_r, "3.1 Parameter Extraction", "Reads URL query strings (?event=Wedding&package=Gold) and pre-binds event type and INR pricing.", font_size=10, space_before=2)
    add_bullet_point(tf_r, "3.2 Client-Side Validation", "Validates required fields: full name, valid email, 10-digit mobile, event date, guest count (>0), and venue.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "3.3 REST API Dispatch", "Dispatches asynchronous HTTP POST JSON payload to /api/bookings backend route.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "3.4 Database Persistence", "Mongoose model schema validates payload and commits document to D1: Bookings with default status 'Pending'.", font_size=10, space_before=4)
    add_bullet_point(tf_r, "3.5 Feedback & State Transition", "Client displays success confirmation; Admin Portal renders record for review and updates status via PATCH endpoint.", font_size=10, space_before=4)

# ==============================================================================
# SLIDE 12: TIMELINE CHART
# ==============================================================================
def build_slide_12(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Project Lifecycle", "Project Development Timeline Chart", "Chronological Development Phases, Milestones & SDLC Execution")
    add_footer(slide, 12)

    img_path = os.path.join(ASSETS_DIR, "Timeline Chart.png")
    top_w = Inches(11.733)
    top_h = Inches(2.3)
    card_img = create_card(slide, Inches(0.8), Inches(1.65), top_w, top_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    if os.path.exists(img_path):
        slide.shapes.add_picture(img_path, Inches(1.0), Inches(1.75), Inches(11.333), Inches(2.1))

    b_y = Inches(4.1)
    b_w = Inches(3.75)
    b_h = Inches(2.7)
    gap_x = Inches(0.24)

    phases = [
        ("PHASE 1 - 3: PLANNING & UI/UX", [
            ("Requirement Analysis (6 July)", "Defined project scope, event categories, and pricing model."),
            ("System Architecture (10 July)", "Formulated System Flowchart, ER Diagram, and DFDs."),
            ("UI/UX Wireframing (12 July)", "Designed dark navy/gold theme tokens and responsive layouts.")
        ]),
        ("PHASE 4 - 6: CORE ENGINEERING", [
            ("Frontend Dev (20 July)", "Built React SPA components, dynamic routing, and booking forms."),
            ("Backend API Routing (25 July)", "Engineered Express endpoints, CORS, and controller logic."),
            ("MongoDB Schemas (29 July)", "Created Mongoose models, timestamps, and aggregation pipelines.")
        ]),
        ("PHASE 7 - 9: ADMIN & DEPLOYMENT", [
            ("Admin Dashboard (8 Aug)", "Implemented KPI metric cards, booking ledger, and status modal."),
            ("Testing & Validation (13 Aug)", "Conducted unit testing, regex validation, and cross-browser checks."),
            ("Academic Report & Defense (16 Aug)", "Generated project documentation and defense presentation.")
        ])
    ]

    for i, (title, items) in enumerate(phases):
        x = Inches(0.8) + i * (b_w + gap_x)
        c = create_card(slide, x, b_y, b_w, b_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
        
        h = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, b_y, b_w, Inches(0.32))
        h.fill.solid()
        h.fill.fore_color.rgb = COLOR_TAG_BG
        h.line.fill.background()
        p_h = h.text_frame.paragraphs[0]
        p_h.text = title
        p_h.font.name = FONT_HEADING
        p_h.font.size = Pt(9.5)
        p_h.font.bold = True
        p_h.font.color.rgb = COLOR_NAVY_DARK
        h.text_frame.margin_left = Inches(0.12)

        tb = slide.shapes.add_textbox(x + Inches(0.15), b_y + Inches(0.36), b_w - Inches(0.3), b_h - Inches(0.42))
        tf = tb.text_frame
        tf.word_wrap = True
        for b_prefix, b_text in items:
            add_bullet_point(tf, b_prefix, b_text, font_size=9.5, space_before=4)

# ==============================================================================
# SLIDE 13: DATABASE SCREENSHOTS
# ==============================================================================
def build_slide_13(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Data Persistence", "Database Schema & Collection Screenshots", "Actual MongoDB Document Structures Captured from MongoDB Compass")
    add_footer(slide, 13)

    db_cards = [
        ("Bookings Collection (bookings)", "db_bookings_collection.png", [
            ("Core Transaction Entity", "Stores client bookings with real-time status transitions."),
            ("Key Fields", "name, email, phone, eventType, package, price, eventDate, guests, venue, status ('Pending' / 'Confirmed' / 'Rejected')."),
            ("Timestamps", "Auto-generated createdAt and updatedAt timestamps.")
        ]),
        ("Messages Collection (messages)", "db_messages_collection.png", [
            ("Customer Inquiries Entity", "Captures direct inquiries submitted via Contact form."),
            ("Key Fields", "name, email, subject, message, status ('New' / 'Read')."),
            ("Admin Visibility", "Enables real-time inquiry tracking and response management.")
        ]),
        ("Users Collection (users)", "db_users_collection.png", [
            ("Customer Accounts Entity", "Maintains registered customer credentials."),
            ("Key Fields", "name, email (Unique Index), phone (10 digits), password."),
            ("Security Rules", "Enforces unique email constraints and password complexity.")
        ])
    ]

    card_w = Inches(3.75)
    card_h = Inches(5.15)
    gap_x = Inches(0.24)

    for i, (title, img_file, bullets) in enumerate(db_cards):
        x = Inches(0.8) + i * (card_w + gap_x)
        c = create_card(slide, x, Inches(1.65), card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
        
        h = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, Inches(1.65), card_w, Inches(0.35))
        h.fill.solid()
        h.fill.fore_color.rgb = COLOR_NAVY_DARK
        h.line.fill.background()
        p_h = h.text_frame.paragraphs[0]
        p_h.text = title
        p_h.font.name = FONT_HEADING
        p_h.font.size = Pt(10)
        p_h.font.bold = True
        p_h.font.color.rgb = COLOR_GOLD_PRIMARY
        h.text_frame.margin_left = Inches(0.12)

        img_path = os.path.join(ASSETS_DIR, img_file)
        if os.path.exists(img_path):
            img_container = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x + Inches(0.15), Inches(2.1), card_w - Inches(0.3), Inches(2.3))
            img_container.fill.solid()
            img_container.fill.fore_color.rgb = COLOR_BG_LIGHT
            img_container.line.color.rgb = COLOR_BORDER_LIGHT
            slide.shapes.add_picture(img_path, x + Inches(0.2), Inches(2.15), card_w - Inches(0.4), Inches(2.2))

        tb = slide.shapes.add_textbox(x + Inches(0.15), Inches(4.45), card_w - Inches(0.3), Inches(2.25))
        tf = tb.text_frame
        tf.word_wrap = True
        for b_prefix, b_text in bullets:
            add_bullet_point(tf, b_prefix, b_text, font_size=9.5, space_before=3)

# ==============================================================================
# SLIDE 14: USER INTERFACE SCREENSHOTS – CLIENT PORTAL
# ==============================================================================
def build_slide_14(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "User Experience", "User Interface Screenshots — Client Portal", "Public-Facing Frontend Interface Built with React 19 & Modern Aesthetic Tokens")
    add_footer(slide, 14)

    screens = [
        ("Homepage & Navigation", "ui_home_page.png", "Features hero banner, branding, service category previews, achievements, and call-to-actions."),
        ("Event Details & Packages", "ui_wedding_details.png", "Displays category showcase, feature badges, itemized inclusions, and 3 tiered pricing packages."),
        ("Dynamic Booking Form", "ui_booking_form.png", "Auto-extracts URL query parameters, calculates INR package price, and performs client-side validation."),
        ("Contact & Office Location", "ui_contact_page.png", "Provides inquiry form with instant validation and embedded Google Map for office location.")
    ]

    card_w = Inches(5.7)
    card_h = Inches(2.45)

    for i, (title, img_file, desc) in enumerate(screens):
        col = i % 2
        row = i // 2
        x = Inches(0.8) if col == 0 else Inches(6.833)
        y = Inches(1.65) if row == 0 else Inches(4.35)

        c = create_card(slide, x, y, card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
        
        img_path = os.path.join(ASSETS_DIR, img_file)
        if os.path.exists(img_path):
            img_box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x + Inches(0.12), y + Inches(0.12), Inches(2.9), card_h - Inches(0.24))
            img_box.fill.solid()
            img_box.fill.fore_color.rgb = COLOR_BG_LIGHT
            img_box.line.color.rgb = COLOR_BORDER_LIGHT
            slide.shapes.add_picture(img_path, x + Inches(0.15), y + Inches(0.15), Inches(2.84), card_h - Inches(0.3))

        tb = slide.shapes.add_textbox(x + Inches(3.1), y + Inches(0.15), card_w - Inches(3.25), card_h - Inches(0.3))
        tf = tb.text_frame
        tf.word_wrap = True
        
        p_t = tf.paragraphs[0]
        p_t.text = title
        p_t.font.name = FONT_HEADING
        p_t.font.size = Pt(11.5)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_NAVY_DARK
        
        p_d = tf.add_paragraph()
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(10)
        p_d.font.color.rgb = COLOR_TEXT_BODY
        p_d.space_before = Pt(4)

# ==============================================================================
# SLIDE 15: USER INTERFACE SCREENSHOTS – ADMIN CONTROL PORTAL
# ==============================================================================
def build_slide_15(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Operational Control", "User Interface Screenshots — Admin Portal", "Real-Time Administrative Dashboard, Booking Status Updates & Analytics")
    add_footer(slide, 15)

    screens = [
        ("Admin KPI Dashboard", "ui_admin_dashboard.png", "Real-time summary metric cards: Total Bookings, Upcoming Events, Total Customers, and Pending Requests."),
        ("Interactive Bookings Ledger", "ui_admin_bookings.png", "Comprehensive tabular list of all client reservations with status badges and quick action controls."),
        ("Booking Status Modal", "ui_admin_booking_modal.png", "Dedicated modal allowing administrators to inspect full details and transition state to Confirmed/Rejected."),
        ("Customer Directory & Inbox", "ui_admin_customers.png", "MongoDB $group aggregation summarizing client booking counts and contact inquiry tracking.")
    ]

    card_w = Inches(5.7)
    card_h = Inches(2.45)

    for i, (title, img_file, desc) in enumerate(screens):
        col = i % 2
        row = i // 2
        x = Inches(0.8) if col == 0 else Inches(6.833)
        y = Inches(1.65) if row == 0 else Inches(4.35)

        c = create_card(slide, x, y, card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
        
        img_path = os.path.join(ASSETS_DIR, img_file)
        if os.path.exists(img_path):
            img_box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x + Inches(0.12), y + Inches(0.12), Inches(2.9), card_h - Inches(0.24))
            img_box.fill.solid()
            img_box.fill.fore_color.rgb = COLOR_BG_LIGHT
            img_box.line.color.rgb = COLOR_BORDER_LIGHT
            slide.shapes.add_picture(img_path, x + Inches(0.15), y + Inches(0.15), Inches(2.84), card_h - Inches(0.3))

        tb = slide.shapes.add_textbox(x + Inches(3.1), y + Inches(0.15), card_w - Inches(3.25), card_h - Inches(0.3))
        tf = tb.text_frame
        tf.word_wrap = True
        
        p_t = tf.paragraphs[0]
        p_t.text = title
        p_t.font.name = FONT_HEADING
        p_t.font.size = Pt(11.5)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_NAVY_DARK
        
        p_d = tf.add_paragraph()
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(10)
        p_d.font.color.rgb = COLOR_TEXT_BODY
        p_d.space_before = Pt(4)

# ==============================================================================
# SLIDE 16: LIMITATIONS & FUTURE ENHANCEMENTS
# ==============================================================================
def build_slide_16(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "System Evaluation", "Limitations & Future Enhancements", "Current Operational Boundaries and Strategic Enterprise Roadmap")
    add_footer(slide, 16)

    col_w = Inches(5.7)
    card_h = Inches(5.15)

    card_l = create_card(slide, Inches(0.8), Inches(1.65), col_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_STATUS_AMBER, border_width=1.0)
    
    hdr_l = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.65), col_w, Inches(0.45))
    hdr_l.fill.solid()
    hdr_l.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_l.line.fill.background()
    p_hl = hdr_l.text_frame.paragraphs[0]
    p_hl.text = "CURRENT SYSTEM LIMITATIONS"
    p_hl.font.name = FONT_HEADING
    p_hl.font.size = Pt(11)
    p_hl.font.bold = True
    p_hl.font.color.rgb = COLOR_STATUS_AMBER
    p_hl.alignment = PP_ALIGN.LEFT
    hdr_l.text_frame.margin_left = Inches(0.2)

    tb_l = slide.shapes.add_textbox(Inches(1.0), Inches(2.2), col_w - Inches(0.4), card_h - Inches(0.65))
    tf_l = tb_l.text_frame
    tf_l.word_wrap = True

    limitations = [
        ("Manual Payment Settlement", "Package prices are calculated and stored in MongoDB; payment transactions are settled offline rather than via online gateways."),
        ("Manual Notification Workflow", "Booking status updates ('Confirmed' / 'Rejected') are tracked on the admin panel without automated email/SMS dispatch."),
        ("Static Package Configuration", "Event categories, package tiers, and prices are configured within frontend definitions rather than an admin CMS."),
        ("Client Self-Service Dashboard", "Registered customers track reservation updates via admin contact rather than a dedicated client-side dashboard.")
    ]
    for bold_p, text_c in limitations:
        add_bullet_point(tf_l, bold_p, text_c, font_size=10.5, space_before=6)

    card_r = create_card(slide, Inches(6.833), Inches(1.65), col_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_GOLD_PRIMARY, border_width=1.0)
    
    hdr_r = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(6.833), Inches(1.65), col_w, Inches(0.45))
    hdr_r.fill.solid()
    hdr_r.fill.fore_color.rgb = COLOR_NAVY_DARK
    hdr_r.line.fill.background()
    p_hr = hdr_r.text_frame.paragraphs[0]
    p_hr.text = "FUTURE SYSTEM ENHANCEMENTS"
    p_hr.font.name = FONT_HEADING
    p_hr.font.size = Pt(11)
    p_hr.font.bold = True
    p_hr.font.color.rgb = COLOR_GOLD_PRIMARY
    p_hr.alignment = PP_ALIGN.LEFT
    hdr_r.text_frame.margin_left = Inches(0.2)

    tb_r = slide.shapes.add_textbox(Inches(7.033), Inches(2.2), col_w - Inches(0.4), card_h - Inches(0.65))
    tf_r = tb_r.text_frame
    tf_r.word_wrap = True

    enhancements = [
        ("Payment Gateway Integration", "Integrating Razorpay / Stripe for advance token payments, digital invoices, and automated receipts."),
        ("Automated Email & SMS Alerts", "Configuring Nodemailer and Twilio API microservices to dispatch instant booking confirmations and reminders."),
        ("Dynamic Admin CMS", "Developing a content management interface for admins to dynamically add event categories, edit packages, and upload images."),
        ("Live Calendar & Slot Engine", "Implementing real-time venue and date availability checking to prevent scheduling conflicts."),
        ("WhatsApp Business Cloud API", "Sending automated event itineraries, venue directions, and status notifications via WhatsApp.")
    ]
    for bold_p, text_c in enhancements:
        add_bullet_point(tf_r, bold_p, text_c, font_size=10.5, space_before=5)

# ==============================================================================
# SLIDE 17: REFERENCES
# ==============================================================================
def build_slide_17(prs):
    slide = prs.slides.add_slide(blank_slide_layout)
    add_bg(slide, is_dark=False)
    add_header(slide, "Academic Documentation", "References & Bibliography", "Official Framework Documentation, Technical Standards & Literature")
    add_footer(slide, 17)

    refs = [
        ("01", "React.js Documentation", "Meta Open Source (2026). React – A JavaScript library for building user interfaces. Official Documentation: https://react.dev/"),
        ("02", "Express.js Web Framework", "StrongLoop / OpenJS Foundation (2026). Express – Fast, unopinionated, minimalist web framework for Node.js. Reference: https://expressjs.com/"),
        ("03", "Node.js Runtime Environment", "OpenJS Foundation (2026). Node.js v20/v24 Documentation & Asynchronous API Reference. Available: https://nodejs.org/"),
        ("04", "MongoDB Community Server", "MongoDB Inc. (2026). The MongoDB Manual – NoSQL Document Database & Aggregation Pipeline Framework. Reference: https://www.mongodb.com/docs/"),
        ("05", "Mongoose ODM Framework", "Automattic Inc. (2026). Mongoose – Elegant MongoDB object modeling for Node.js applications. Reference: https://mongoosejs.com/docs/"),
        ("06", "Bootstrap & MDN Web Docs", "Bootstrap Core Team (2026) v5.3 Toolkit (https://getbootstrap.com/) & Mozilla Developer Network (HTML5, CSS3, JavaScript ES6+ Standard).")
    ]

    card_w = Inches(5.7)
    card_h = Inches(1.55)
    gap_y = Inches(0.2)

    for i, (num, title, desc) in enumerate(refs):
        col = i % 2
        row = i // 2
        x = Inches(0.8) if col == 0 else Inches(6.833)
        y = Inches(1.65) + row * (card_h + gap_y)

        c = create_card(slide, x, y, card_w, card_h, bg_color=COLOR_CARD_WHITE, border_color=COLOR_BORDER_LIGHT)
        
        pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x + Inches(0.12), y + Inches(0.15), Inches(0.55), Inches(0.4))
        pill.fill.solid()
        pill.fill.fore_color.rgb = COLOR_NAVY_DARK
        pill.line.color.rgb = COLOR_GOLD_PRIMARY
        pill.line.width = Pt(1)
        p_p = pill.text_frame.paragraphs[0]
        p_p.text = num
        p_p.font.name = FONT_HEADING
        p_p.font.size = Pt(11)
        p_p.font.bold = True
        p_p.font.color.rgb = COLOR_GOLD_PRIMARY
        p_p.alignment = PP_ALIGN.CENTER

        tb = slide.shapes.add_textbox(x + Inches(0.78), y + Inches(0.12), card_w - Inches(0.9), card_h - Inches(0.24))
        tf = tb.text_frame
        tf.word_wrap = True
        
        p_t = tf.paragraphs[0]
        p_t.text = title
        p_t.font.name = FONT_HEADING
        p_t.font.size = Pt(11)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_NAVY_DARK
        
        p_d = tf.add_paragraph()
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(9.5)
        p_d.font.color.rgb = COLOR_TEXT_MUTED
        p_d.space_before = Pt(2)

# ==============================================================================
# MAIN EXECUTION
# ==============================================================================
print("Re-generating 17-slide PowerPoint presentation with visual polish...")

build_slide_1(prs)   # 1. Cover Page
build_slide_2(prs)   # 2. Minor Project Completion Certificate
build_slide_3(prs)   # 3. Index
build_slide_4(prs)   # 4. Introduction of Project
build_slide_5(prs)   # 5. Objectives & Advantages
build_slide_6(prs)   # 6. System Configuration
build_slide_7(prs)   # 7. System Flowchart
build_slide_8(prs)   # 8. E-R Diagram
build_slide_9(prs)   # 9. DFD Level 0 Context Diagram
build_slide_10(prs)  # 10. DFD Level 1 Major Processes
build_slide_11(prs)  # 11. DFD Level 2 Booking Process
build_slide_12(prs)  # 12. Timeline Chart
build_slide_13(prs)  # 13. Database Screenshots
build_slide_14(prs)  # 14. UI Screenshots (Client Portal)
build_slide_15(prs)  # 15. UI Screenshots (Admin Portal)
build_slide_16(prs)  # 16. Limitations & Future Enhancements
build_slide_17(prs)  # 17. References

prs.save(PPTX_PATH)
print(f"SUCCESS: Refined Presentation saved to: {PPTX_PATH}")
