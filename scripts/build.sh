set -eu
quarto render book --to typst --output-dir _pdf
quarto render book --to html
cp book/_pdf/Relations.pdf book/_book/
