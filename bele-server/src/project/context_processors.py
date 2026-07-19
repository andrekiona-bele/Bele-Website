def site_context(request):
    """Site-wide template context — footer section visibility flags let the
    same footer partial serve every page without each view repeating them."""
    return {
        "site_name": "Bele Technologies",
        "footer_show_explore": True,
        "footer_show_company": True,
        "footer_show_support": True,
        "footer_show_legal": True,
    }
