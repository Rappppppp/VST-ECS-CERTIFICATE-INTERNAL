import glob
import os

# Get the current directory
current_directory = os.getcwd() + '/src/logos/'
print(current_directory)
# Get all .png files in the current directory
logos = glob.glob(os.path.join(current_directory, '*.png'))
# logos = [f'import {"".join(word.capitalize() for word in os.path.basename(logo)[:-4].split("_"))} from "./{os.path.basename(logo)}"' for logo in logos]
# print("\n".join(logos))

logos = [ '{ name: ' + f'"{os.path.basename(logo)[:-4].title().replace("_", "")}",' + ' logo_path: ' + f'{"".join(word.capitalize() for word in os.path.basename(logo)[:-4].split("_"))}' + ' },' for logo in logos]
print("\n".join(logos))